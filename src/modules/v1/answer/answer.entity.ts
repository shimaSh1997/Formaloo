import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { v4 as uuidv4 } from "uuid";
import { ResponseEntity } from "../response/response.entity";
import { QuestionEntity } from "../question/question.entity";

@Entity("answer")
export class AnswerEntity {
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
    type: "nvarchar",
    length: 500,
    nullable: false,
  })
  textAnswer: string;

  @Column({
    type: "int",
    nullable: false,
  })
  numberAnswer: number;

  @Column({
    type: "date",
    nullable: false,
  })
  dateAnswer: Date;

  @ManyToOne(() => ResponseEntity, (response) => response.answers)
  response: ResponseEntity;

  @ManyToOne(() => QuestionEntity, (question) => question.answers)
  question: QuestionEntity;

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
