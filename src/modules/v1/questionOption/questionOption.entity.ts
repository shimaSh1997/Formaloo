import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { v4 as uuidv4 } from "uuid";
import { QuestionEntity } from "../question/question.entity";

@Entity("question_option")
export class QuestionOptionEntity {
  @PrimaryGeneratedColumn()
  id: number;

  // @Column({
  //   type: "varchar",
  //   length: 36,
  //   unique: true,
  //   nullable: false,
  // })
  // universalId: string;

  @Column({
    type: "nvarchar",
    length: 500,
    nullable: false,
  })
  textOption: string;


  @ManyToOne(() => QuestionEntity, (question) => question.options)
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
