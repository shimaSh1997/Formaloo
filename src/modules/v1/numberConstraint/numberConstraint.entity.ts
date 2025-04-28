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

@Entity("number-constraint")
export class NumberConstraintEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: "float",
    nullable: true,
  })
  minValue: number;

  @Column({
    type: "float",
    nullable: true,
  })
  maxValue: number;

  @OneToOne(() => QuestionEntity, (question) => question.numberConstraint)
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
