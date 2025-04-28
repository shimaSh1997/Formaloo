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
@Entity("response")
export class ResponseEntity {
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
    unique: true,
    nullable: false,
  })
  userId: string;

  @Column({
    type: "date",
    nullable: false,
  })
  submittedAt: Date;

  @ManyToOne(() => SurveyEntity, (survey) => survey.responses)
  survey: SurveyEntity;

  @OneToMany(() => AnswerEntity, (answer) => answer.response)
  answers: AnswerEntity[];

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
