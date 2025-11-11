import DocumentStore from "ravendb";
import { CreateUserInput } from "../application/dto/CreateUserInput";
import { CreateUserOutput } from "../application/dto/CreateUserOutput";
import { UpdateUserInput } from "../application/dto/UpdateUserInput";
import { User } from "../domain/entities/User";
import { UserRepository } from "../domain/ports/UserRepository";
import { UserId } from "../domain/value-objects/UserId";
import { UserDocument } from "./dto/UserDocument";

export class UserRepositoryAdapter implements UserRepository {
  constructor(private readonly store: DocumentStore) {}

  async create(
    user: CreateUserInput,
    image?: Buffer | { buffer: Buffer; mimeType?: string; filename?: string }
  ): Promise<CreateUserOutput> {
    const session = this.store.openSession();

    try {
      const userId = UserId.create();
      const id = `Users/${userId.value}`;
      const now = new Date().toISOString();

      let pathImage = user.pathImage;

      // Determine attachment name and mimeType when image provided
      let attachmentName: string | null = null;
      let attachmentMime: string | undefined;

      if (image) {
        if (Buffer.isBuffer(image)) {
          attachmentName = `profile-${userId.value}.jpg`;
          attachmentMime = "image/jpeg";
        } else {
          const img = image as {
            buffer: Buffer;
            mimeType?: string;
            filename?: string;
          };
          // prefer provided filename, otherwise fallback to profile-{id} with extension
          if (img.filename) {
            attachmentName = img.filename;
          } else if (img.mimeType) {
            const ext = img.mimeType.split("/")[1] || "jpg";
            attachmentName = `profile-${userId.value}.${ext}`;
          } else {
            attachmentName = `profile-${userId.value}.jpg`;
          }
          attachmentMime = img.mimeType || "image/jpeg";
        }

        pathImage = attachmentName;
      }

      const doc: UserDocument = {
        id: userId.value,
        name: user.name,
        cpf: user.cpf,
        email: user.email,
        password: user.password,
        birthdate: user.birthdate.toISOString(),
        description: user.description,
        role: user.role || "candidate",
        pathImage: pathImage,
        createdAt: now,
        updatedAt: now,
      };

      await session.store(doc, id);

      const metadata = session.advanced.getMetadataFor(doc);
      metadata["@collection"] = "Users";

      // Salvar documento primeiro (sem attachment via cliente Node.js)
      await session.saveChanges();

      // Upload do attachment via HTTP REST API direta do RavenDB
      // Isso contorna o bug do cliente Node.js que corrompe dados binários
      if (image && pathImage) {
        const buffer = Buffer.isBuffer(image)
          ? (image as Buffer)
          : (image as any).buffer;
        const mime = !Buffer.isBuffer(image)
          ? (image as any).mimeType
          : attachmentMime;

        // Upload via HTTP REST API
        const urls =
          (this.store as any)._urls || (this.store as any).urls || [];
        const database = (this.store as any).database;

        if (urls.length && database) {
          const baseUrl = urls[0];
          const attachmentUrl = `${baseUrl}/databases/${database}/attachments?id=${encodeURIComponent(
            id
          )}&name=${encodeURIComponent(pathImage)}`;

          const response = await fetch(attachmentUrl, {
            method: "PUT",
            headers: {
              "Content-Type": mime || "image/jpeg",
            },
            body: buffer,
          });

          if (!response.ok) {
            throw new Error(`Failed to upload attachment: ${response.status}`);
          }
        }
      }

      return { id: userId.value };
    } finally {
      session.dispose();
    }
  }

  async findByEmail(email: string): Promise<User | null> {
    const session = this.store.openSession();

    try {
      const doc = await session
        .query<UserDocument>({ collection: "Users" })
        .whereEquals("email", email)
        .waitForNonStaleResults()
        .firstOrNull();

      if (!doc) return null;

      const cleanId = doc.id.includes("/") ? doc.id.split("/")[1] : doc.id;

      return new User(
        UserId.fromString(cleanId),
        doc.name,
        doc.cpf,
        doc.email,
        doc.password,
        new Date(doc.birthdate),
        doc.description,
        doc.role,
        doc.pathImage,
        new Date(doc.createdAt),
        new Date(doc.updatedAt)
      );
    } finally {
      session.dispose();
    }
  }

  async findById(id: string): Promise<User | null> {
    const session = this.store.openSession();

    try {
      const doc = await session.load<UserDocument>(`Users/${id}`);

      if (!doc) return null;

      const cleanId = doc.id.includes("/") ? doc.id.split("/")[1] : doc.id;

      return new User(
        UserId.fromString(cleanId),
        doc.name,
        doc.cpf,
        doc.email,
        doc.password,
        new Date(doc.birthdate),
        doc.description,
        doc.role,
        doc.pathImage,
        new Date(doc.createdAt),
        new Date(doc.updatedAt)
      );
    } finally {
      session.dispose();
    }
  }

  async findByCpf(cpf: string): Promise<User | null> {
    const session = this.store.openSession();

    try {
      const doc = await session
        .query<UserDocument>({ collection: "Users" })
        .whereEquals("cpf", cpf)
        .waitForNonStaleResults()
        .firstOrNull();

      if (!doc) return null;

      const cleanId = doc.id.includes("/") ? doc.id.split("/")[1] : doc.id;

      return new User(
        UserId.fromString(cleanId),
        doc.name,
        doc.cpf,
        doc.email,
        doc.password,
        new Date(doc.birthdate),
        doc.description,
        doc.role,
        doc.pathImage,
        new Date(doc.createdAt),
        new Date(doc.updatedAt)
      );
    } finally {
      session.dispose();
    }
  }

  async update(user: UpdateUserInput): Promise<void> {
    const session = this.store.openSession();

    try {
      const doc = await session.load<UserDocument>(`Users/${user.id}`);

      if (!doc) {
        throw new Error("User not found");
      }

      Object.entries(user).forEach(([key, value]) => {
        if (key !== "id" && value !== undefined) {
          if (key === "birthdate" && value instanceof Date) {
            doc[key] = value.toISOString();
          } else {
            doc[key as keyof UserDocument] = value as any;
          }
        }
      });

      await session.saveChanges();
    } finally {
      session.dispose();
    }
  }

  async delete(id: string): Promise<void> {
    const session = this.store.openSession();

    try {
      await session.delete(`Users/${id}`);
      await session.saveChanges();
    } finally {
      session.dispose();
    }
  }

  async findAll(): Promise<User[]> {
    const session = this.store.openSession();

    try {
      const docs = await session
        .query<UserDocument>({ collection: "Users" })
        .waitForNonStaleResults()
        .all();

      return docs.map((doc) => {
        const cleanId = doc.id.includes("/") ? doc.id.split("/")[1] : doc.id;

        return new User(
          UserId.fromString(cleanId),
          doc.name,
          doc.cpf,
          doc.email,
          doc.password,
          new Date(doc.birthdate),
          doc.description,
          doc.role,
          doc.pathImage,
          new Date(doc.createdAt),
          new Date(doc.updatedAt)
        );
      });
    } finally {
      session.dispose();
    }
  }

  async updateImage(
    userId: string,
    image: Buffer | { buffer: Buffer; mimeType?: string; filename?: string }
  ): Promise<void> {
    const session = this.store.openSession();

    try {
      const userDocId = `Users/${userId}`;
      const doc = await session.load<UserDocument>(userDocId);

      if (!doc) {
        throw new Error("User not found");
      }
      // Determine attachment name and mimeType
      let attachmentName: string;
      let mimeType: string | undefined;

      if (Buffer.isBuffer(image)) {
        attachmentName = `profile-${userId}.jpg`;
        mimeType = "image/jpeg";
      } else {
        const img = image as {
          buffer: Buffer;
          mimeType?: string;
          filename?: string;
        };
        attachmentName =
          img.filename ||
          `profile-${userId}.${(img.mimeType || "image/jpeg").split("/")[1]}`;
        mimeType = img.mimeType || "image/jpeg";
        image = img.buffer as any;
      }

      // Upload via HTTP REST API (contorna bug do cliente Node.js)
      const urls = (this.store as any)._urls || (this.store as any).urls || [];
      const database = (this.store as any).database;

      if (urls.length && database) {
        const baseUrl = urls[0];
        const attachmentUrl = `${baseUrl}/databases/${database}/attachments?id=${encodeURIComponent(
          userDocId
        )}&name=${encodeURIComponent(attachmentName)}`;

        const response = await fetch(attachmentUrl, {
          method: "PUT",
          headers: {
            "Content-Type": mimeType || "image/jpeg",
          },
          body: image as Buffer,
        });

        if (!response.ok) {
          throw new Error(`Failed to upload attachment: ${response.status}`);
        }
      }

      doc.pathImage = attachmentName;
      doc.updatedAt = new Date().toISOString();

      await session.saveChanges();
    } finally {
      session.dispose();
    }
  }

  async getImageBuffer(
    userId: string
  ): Promise<{ buffer: Buffer; contentType?: string } | null> {
    const session = this.store.openSession();

    try {
      const userDocId = `Users/${userId}`;
      const doc = await session.load<UserDocument>(userDocId);

      if (!doc || !doc.pathImage) {
        return null;
      }

      // Buscar anexo via HTTP REST API direta do RavenDB
      // (contorna bug do cliente Node.js que corrompe streams binários)
      const urls = (this.store as any)._urls || (this.store as any).urls || [];
      const database = (this.store as any).database;

      if (!urls.length || !database) {
        return null;
      }

      const baseUrl = urls[0];
      const attachmentUrl = `${baseUrl}/databases/${database}/attachments?id=${encodeURIComponent(
        userDocId
      )}&name=${encodeURIComponent(doc.pathImage)}`;

      const response = await fetch(attachmentUrl, {
        method: "GET",
        headers: {
          Accept: "application/octet-stream",
        },
      });

      if (!response.ok) {
        return null;
      }

      const arrayBuffer = await response.arrayBuffer();
      const buf = Buffer.from(arrayBuffer);
      const contentType = response.headers.get("Content-Type") || undefined;

      return { buffer: buf, contentType };
    } finally {
      session.dispose();
    }
  }
}
