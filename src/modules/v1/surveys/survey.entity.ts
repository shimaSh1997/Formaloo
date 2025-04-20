import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { v4 as uuidv4 } from "uuid";
import { typeOfSurvey } from "./type";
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
    type: "tinyint",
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

  @Column({
    type: "nvarchar",
    length: 150,
    nullable: false,
  })
  url: string;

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
