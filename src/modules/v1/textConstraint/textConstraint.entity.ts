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

@Entity("text_constraint")
export class TextConstraintEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: "int",
    nullable: true,
  })
  minLength: number;

  @Column({
    type: "int",
    nullable: true,
  })
  maxLength: number;

  @OneToOne(() => QuestionEntity, (question) => question.textConstraint)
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
