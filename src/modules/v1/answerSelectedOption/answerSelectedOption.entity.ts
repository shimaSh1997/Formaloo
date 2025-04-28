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
import { SurveyEntity } from "../surveys/survey.entity";
import { AnswerEntity } from "../answer/answer.entity";
import { typeOfAnswer } from "../question/type";
import { QuestionOptionEntity } from "../questionOption/questionOption.entity";

@Entity("answer_selected_option")
export class AnswerSelectedOptionEntity {
  @PrimaryGeneratedColumn()
  id: number;

  // @Column({
  //   type: "varchar",
  //   length: 36,
  //   unique: true,
  //   nullable: false,
  // })
  // universalId: string;

  @ManyToOne(() => AnswerEntity, (answer) => answer.selectedOptions)
  answer: AnswerEntity;

  @ManyToOne(() => QuestionOptionEntity)
  questionOption: QuestionOptionEntity;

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

  // @BeforeInsert()
  // generateUniversalId() {
  //   this.universalId = uuidv4();
  // }
}

//   @ManyToOne(() => AnswerEntity, (answer) => answer.selectedOptions)
//   answer: AnswerEntity;

//   @ManyToOne(() => questionOptionEntity, () => questionOptionEntity)
//   questionOption: questionOptionEntity;
