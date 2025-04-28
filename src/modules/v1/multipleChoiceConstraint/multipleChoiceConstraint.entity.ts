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

@Entity("multiple_choice_constraint")
export class MultipleChoiceConstraintEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: "int",
    nullable: true,
  })
  maxSelectedOption: number;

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
