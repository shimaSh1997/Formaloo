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
import { SurveyEntity } from "../surveys/survey.entity";
import { RefrenceConnectorEntity } from "../refrenceConnector/refrenceConnector.entity";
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
    nullable: true,
  })
  answererId: string;

  // nullable would be true in order to categorize personal and public survey
  @Column({
    type: "nvarchar",
    length: 500,
    nullable: true,
  })
  cellphoneNumber: string;

  // In AnswerLogEntity
  @ManyToOne(() => RefrenceConnectorEntity, (ref) => ref.answerLogs, {
    nullable: true, // Important since it's only for private users
    createForeignKeyConstraints: false, // Recommended to avoid migration issues
  })
  @JoinColumn({
    name: "cellphoneNumber",
    referencedColumnName: "cellphoneNumber",
  })
  refrenceConnector: RefrenceConnectorEntity | null;

  @ManyToOne(() => SurveyEntity, (survey) => survey.id, {
    nullable: false,
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "surveyId" })
  survey: SurveyEntity;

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
