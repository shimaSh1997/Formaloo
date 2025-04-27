import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { v4 as uuidv4 } from "uuid";
import { typeOfQuestion } from "./type";
import { SurveyEntity } from "../surveys/survey.entity";
import { AnswerEntity } from "../answer/answer.entity";
import { OptionEntity } from "../option/option.entity";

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
  text: string;

  @Column({
    type: "varchar",
    enum: typeOfQuestion,
    nullable: false,
    default: typeOfQuestion.TEXT,
  })
  type: typeOfQuestion;

  @Column({
    type: "bit",
    nullable: true,
  })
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
  survey: SurveyEntity;

  @OneToMany(() => AnswerEntity, (answer) => answer.question)
  answers: AnswerEntity[];

  @OneToMany(() => OptionEntity, (option) => option.question)
  options: OptionEntity[];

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
