import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { v4 as uuidv4 } from "uuid";
import { SurveyEntity } from "../surveys/survey.entity";
import { QuestionOptionEntity } from "../questionOption/questionOption.entity";
import { typeOfAnswer } from "./type";
import { TextConstraintEntity } from "../textConstraint/textConstraint.entity";
import { NumberConstraintEntity } from "../numberConstraint/numberConstraint.entity";
import { MultipleChoiceConstraintEntity } from "../multipleChoiceConstraint/multipleChoiceConstraint.entity";
import { AnswerLogEntity } from "../answerLog/answerLog.entity";

@Entity("question")
export class QuestionEntity {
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
  questionText: string;

  @Column({
    type: "nvarchar",
    enum: typeOfAnswer,
    nullable: false,
    default: typeOfAnswer.TEXT,
  })
  answerType: typeOfAnswer;

  @Column({ default: false })
  is_required: boolean;

  @Column({
    type: "nvarchar",
    length: 500,
    nullable: false,
  })
  description: string;

  @Column({
    type: "int",
    nullable: false,
  })
  order: number;

  @ManyToOne(() => SurveyEntity, (survey) => survey.questions)
  @JoinColumn()
  survey: SurveyEntity;

  @OneToMany(() => AnswerLogEntity, (answer) => answer.question)
  answerLogs: AnswerLogEntity[];

  @OneToMany(() => QuestionOptionEntity, (option) => option.question, {
    // onDelete: "CASCADE",
  })
  options: QuestionOptionEntity[];

  @OneToOne(
    () => TextConstraintEntity,
    (textConstraint) => textConstraint.question
  )
  textConstraint: TextConstraintEntity;

  @OneToOne(
    () => NumberConstraintEntity,
    (numberConstraint) => numberConstraint.question
  )
  numberConstraint: NumberConstraintEntity;

  @OneToOne(
    () => MultipleChoiceConstraintEntity,
    (multiConstraint) => multiConstraint.question
  )
  multipleChoiceConstraint: MultipleChoiceConstraintEntity;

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
