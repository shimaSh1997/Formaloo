import { SurveyEntity } from "../../../../modules/v1/surveys/survey.entity";
import mainDatabase from "../../../../typeorm/mainDatabase";
import * as yup from "yup";

// Main validation schema
export const CreateRefrenceConnectorSchema = yup
  .object({
    exclusive: yup
      .array()
      .of(yup.string().uuid("must be valid uuids"))
      .optional(),
    url: yup.string().optional(),
    target: yup.string().optional(),
    targetId: yup.string().optional(),
    surveyId: yup
      .string()
      .uuid("must be valid uuid")
      .required()
      .test("exists", "survey does not exist", async (val) => {
        const surveyRepo = (await mainDatabase.getInstance()).getRepository(
          SurveyEntity
        );
        const survey = await surveyRepo.findOneBy({ universalId: val });
        return !!survey;
      }),
    name: yup.string().optional(),
    family: yup.string().optional(),
    cellPhone: yup.string().optional(),
  })
  .test("body-type-check", "Invalid request format", function (value) {
    if (!value) return false;

    const hasNameFamily = value.name && value.family;
    const hasUrlExclusive =
      value.url !== undefined && value.exclusive !== undefined;

    // Type 2: Name/Family case
    if (hasNameFamily) {
      if (!value.cellPhone) {
        return this.createError({
          path: "cellPhone",
          message: "cellPhone is required when providing name/family",
        });
      }
      // Allow empty url and empty array for exclusive
      if (value.url !== undefined && value.url !== "") {
        return this.createError({
          path: "url",
          message: "url must be empty when providing name/family",
        });
      }
      if (value.exclusive !== undefined && value.exclusive.length > 0) {
        return this.createError({
          path: "exclusive",
          message: "exclusive must be empty when providing name/family",
        });
      }
      return true;
    }
    // Type 1: URL/Exclusive case
    else if (hasUrlExclusive) {
      if (!value.url) {
        return this.createError({
          path: "url",
          message: "url is required for this request type",
        });
      }
      if (!value.exclusive || value.exclusive.length === 0) {
        return this.createError({
          path: "exclusive",
          message:
            "exclusive array with UUIDs is required for this request type",
        });
      }
      // Should not have name/family/cellPhone
      if (value.name || value.family || value.cellPhone) {
        return this.createError({
          path: this.path,
          message:
            "name, family and cellPhone must not be provided when using url/exclusive",
        });
      }
      return true;
    }

    // If neither type matches
    return this.createError({
      path: this.path,
      message:
        "Request must be either:\n" +
        "1. With url and exclusive array (without name/family/cellPhone)\n" +
        "2. With name, family and cellPhone (url must be empty and exclusive must be empty array)",
    });
  });

export type CreateRefrenceConnectorDto = yup.InferType<
  typeof CreateRefrenceConnectorSchema
>;
