import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { v4 as uuidv4 } from "uuid";
import { typeOfSurvey } from "./type";
import { QuestionEntity } from "../question/question.entity";
import { AnswerLogEntity } from "../answerLog/answerLog.entity";
@Entity("survey")
export class SurveyEntity {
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
  title: string;

  @Column({
    type: "datetime",
    nullable: false,
    default: () => 'CURRENT_TIMESTAMP',
  })
  endDate: Date;

  @Column({
    type: "varchar",
    enum: typeOfSurvey,
    nullable: false,
    default: typeOfSurvey.PERSONAL,
  })
  type: typeOfSurvey;

  @Column({
    type: "nvarchar",
    length: 300,
    nullable: false,
  })
  department: string;

  // @Column({
  //   type: "nvarchar",
  //   length: 150,
  //   nullable: false,
  // })
  // url: string;

  @OneToMany(() => QuestionEntity, (question) => question.survey)
  questions: QuestionEntity[];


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
