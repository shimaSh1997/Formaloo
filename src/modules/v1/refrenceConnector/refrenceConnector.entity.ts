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
import { AnswerLogEntity } from "../answerLog/answerLog.entity";

@Entity("refrence-connector")
export class RefrenceConnectorEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: "varchar",
    length: 36,
    unique: true,
    nullable: false,
  })
  generatedUUID: string;

  @Column({
    type: "nvarchar",
    length: 500,
    nullable: false,
  })
  cellphoneNumber: true;

  // In RefrenceConnectorEntity
  @OneToMany(() => AnswerLogEntity, (answerLog) => answerLog.refrenceConnector)
  answerLogs: AnswerLogEntity[];

  @Column({
    type: "nvarchar",
    length: 500,
    nullable: false,
  })
  target: string;

  //new add this fields
  @Column({
    type: "nvarchar",
    length: 300,
    nullable: true,
  })
  firstName: string;

  @Column({
    type: "nvarchar",
    length: 300,
    nullable: true,
  })
  lastName: string;

  @Column({
    type: "nvarchar",
    length: 500,
    nullable: false,
  })
  targetId: string;

  @Column({
    type: "nvarchar",
    length: 500,
    nullable: false,
  })
  surveyId: string;

  @Column({ default: false })
  status: boolean;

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
  // generateUUID() {
  //   this.generatedUUID = uuidv4();
  // }
}
