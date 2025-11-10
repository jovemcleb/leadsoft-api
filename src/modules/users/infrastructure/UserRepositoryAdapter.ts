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

  async create(user: CreateUserInput, imageBuffer?: Buffer): Promise<CreateUserOutput> {
    const session = this.store.openSession();

    try {
      const userId = UserId.create();
      const id = `Users/${userId.value}`;
      const now = new Date().toISOString();

      let pathImage = user.pathImage;
      
      // Se há imagem, define o nome do attachment
      if (imageBuffer) {
        pathImage = `profile-${userId.value}.jpg`;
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

      // Se há imagem, armazena como attachment na mesma transação
      if (imageBuffer && pathImage) {
        session.advanced.attachments.store(
          id,
          pathImage,
          imageBuffer,
          "image/jpeg"
        );
      }

      await session.saveChanges();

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

  async updateImage(userId: string, imageBuffer: Buffer): Promise<void> {
    const session = this.store.openSession();

    try {
      const userDocId = `Users/${userId}`;
      const doc = await session.load<UserDocument>(userDocId);

      if (!doc) {
        throw new Error("User not found");
      }

      const attachmentName = `profile-${userId}.jpg`;

      session.advanced.attachments.store(
        userDocId,
        attachmentName,
        imageBuffer,
        "image/jpeg"
      );

      doc.pathImage = attachmentName;
      doc.updatedAt = new Date().toISOString();

      await session.saveChanges();
    } finally {
      session.dispose();
    }
  }

  async getImageBuffer(userId: string): Promise<Buffer | null> {
    const session = this.store.openSession();

    try {
      const userDocId = `Users/${userId}`;
      const doc = await session.load<UserDocument>(userDocId);

      if (!doc || !doc.pathImage) {
        return null;
      }

      const attachment = await session.advanced.attachments.get(
        userDocId,
        doc.pathImage
      );

      if (!attachment || !attachment.data) {
        return null;
      }

      return Buffer.from(attachment.data as any);
    } finally {
      session.dispose();
    }
  }
}
