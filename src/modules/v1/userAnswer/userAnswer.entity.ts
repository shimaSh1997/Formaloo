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
import { SurveyEntity } from "../surveys/survey.entity";
import { AnswerEntity } from "../answer/answer.entity";
import { QuestionOptionEntity } from "../questionOption/questionOption.entity";
@Entity("user-answer")
export class UserAnswerEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: "varchar",
    length: 36,
    unique: true,
    nullable: false,
  })
  universalId: string;

  @Column({})
  userId: "string";

  @ManyToOne(() => SurveyEntity)
  @JoinColumn({ name: "surveyId" })
  survey: SurveyEntity;

  @ManyToOne(() => QuestionEntity)
  @JoinColumn({ name: "questionId" })
  question: QuestionEntity;

  @ManyToOne(() => AnswerEntity)
  @JoinColumn({ name: "answerId" })
  answer: AnswerEntity;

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
