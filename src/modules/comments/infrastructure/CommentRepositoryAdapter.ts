import { DeleteByQueryOperation, DocumentStore, IndexQuery } from "ravendb";
import { Comment } from "../domain/entities/Comment";
import { CommentRepository } from "../domain/ports/CommentRepository";
import { CommentDocument } from "./dto/CommentDocument";

export class CommentRepositoryAdapter implements CommentRepository {
  constructor(private readonly store: DocumentStore) {}

  private async deleteByQuery(
    query: string,
    queryParameters: Record<string, any>
  ): Promise<void> {
    const indexQuery = new IndexQuery();
    indexQuery.query = query;
    indexQuery.queryParameters = queryParameters as any;

    const deleteOperation = new DeleteByQueryOperation(indexQuery);
    const operation = await this.store.operations.send(deleteOperation);
    await operation.waitForCompletion();
  }

  async create(comment: Comment): Promise<void> {
    const session = this.store.openSession();

    try {
      const doc: CommentDocument = {
        "@metadata": {
          "@collection": "Comments",
        },
        id: `Comments/${comment.id.value}`,
        userId: comment.userId,
        targetUserId: comment.targetUserId,
        content: comment.content,
        createdAt: comment.createdAt,
        updatedAt: comment.updatedAt,
      };

      await session.store(doc);
      await session.saveChanges();
    } finally {
      session.dispose();
    }
  }

  async findById(id: string): Promise<Comment | null> {
    const session = this.store.openSession();

    try {
      const doc = await session.load<CommentDocument>(`Comments/${id}`);

      if (!doc) return null;

      return Comment.restore({
        id: doc.id.replace("Comments/", ""),
        userId: doc.userId,
        targetUserId: doc.targetUserId,
        content: doc.content,
        createdAt: doc.createdAt,
        updatedAt: doc.updatedAt,
      });
    } finally {
      session.dispose();
    }
  }

  async findByTargetUserId(targetUserId: string): Promise<Comment[]> {
    const session = this.store.openSession();

    try {
      const docs = await session
        .query<CommentDocument>({ collection: "Comments" })
        .whereEquals("targetUserId", targetUserId)
        .orderByDescending("createdAt")
        .all();

      return docs.map((doc) =>
        Comment.restore({
          id: doc.id.replace("Comments/", ""),
          userId: doc.userId,
          targetUserId: doc.targetUserId,
          content: doc.content,
          createdAt: doc.createdAt,
          updatedAt: doc.updatedAt,
        })
      );
    } finally {
      session.dispose();
    }
  }

  async delete(id: string): Promise<void> {
    const session = this.store.openSession();

    try {
      await session.delete(`Comments/${id}`);
      await session.saveChanges();
    } finally {
      session.dispose();
    }
  }

  async deleteByUserId(userId: string): Promise<void> {
    await this.deleteByQuery(`from Comments where userId = $userId`, { userId });
  }

  async deleteByTargetUserId(targetUserId: string): Promise<void> {
    await this.deleteByQuery(
      `from Comments where targetUserId = $targetUserId`,
      { targetUserId }
    );
  }
}
