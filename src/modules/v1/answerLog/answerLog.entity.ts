import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { v4 as uuidv4 } from "uuid";
import { QuestionEntity } from "../question/question.entity";
import { QuestionOptionEntity } from "../questionOption/questionOption.entity";
@Entity("answer-log")
export class AnswerLogEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: "varchar",
    length: 36,
    unique: true,
    nullable: false,
  })
  universalId: string;

  @Column({
    type: "varchar",
    length: 36,
    nullable: false,
  })
  userId: string;

  @ManyToOne(() => QuestionEntity, (question) => question.id, {
    nullable: false,
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "questionId" })
  question: QuestionEntity;

  @ManyToOne(() => QuestionOptionEntity, (option) => option.id, {
    nullable: true,
    onDelete: "SET NULL",
  })
  @JoinColumn({ name: "answerOptionId" })
  answerOption: QuestionOptionEntity | null;

  @Column({
    type: "nvarchar",
    nullable: true,
  })
  answerText: string | null;

  @CreateDateColumn({
    type: "datetime",
    default: () => "CURRENT_TIMESTAMP",
    select: true,
  })
  createdAt: Date;

  @UpdateDateColumn({
    type: "datetime",
    nullable: true,
    select: false,
  })
  updatedAt: Date;

  @DeleteDateColumn({
    type: "datetime",
    nullable: true,
    select: false,
  })
  deletedAt: Date;

  @BeforeInsert()
  generateUniversalId() {
    this.universalId = uuidv4();
  }
}
