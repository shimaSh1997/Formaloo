import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { QuestionEntity } from "../question/question.entity";
import { optionCount } from "./type";

@Entity("multiple_choice_constraint")
export class MultipleChoiceConstraintEntity {
  @PrimaryGeneratedColumn()
  id: number;

  // @Column({
  //   type: "int",
  //   nullable: true,
  // })
  // maxSelectedOption: number;

  @Column({
    type: "nvarchar",
    enum: optionCount,
    nullable: false,
    default: optionCount.first_option,
  })
  maxSelectedOption: optionCount;

  @OneToOne(
    () => QuestionEntity,
    (question) => question.multipleChoiceConstraint
  )
  @JoinColumn()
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

  // @BeforeInsert()
  // generateUniversalId() {
  //   this.universalId = uuidv4();
  // }
}
