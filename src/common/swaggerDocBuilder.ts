import { ObjectSchema } from "yup";

export function getSchema(yupSchema: ObjectSchema<any>): any {
  const description = yupSchema.describe();

  const convert = (desc: any): any => {
    const type = desc.type;
    const schema: any = { type };

    if (type === "object") {
      schema.properties = {};
      schema.required = [];

      for (const [key, value] of Object.entries(desc.fields)) {
        const fieldDesc = value as any;

        schema.properties[key] = convert(fieldDesc);

        if (Array.isArray(fieldDesc.tests)) {
          const isRequired = fieldDesc.tests.some(
            (test: any) => test.name === "required"
          );
          if (isRequired) {
            schema.required.push(key);
          }
        }
      }

      if (schema.required.length === 0) {
        delete schema.required;
      }
    } else if (type === "array") {
      schema.items = convert(desc.innerType);
    }

    return schema;
  };

  return convert(description);
}

export function generateExampleFromSchema(schema: any): any {
  if (!schema || typeof schema !== "object") return null;

  switch (schema.type) {
    case "string":
      return "string_example";
    case "number":
    case "integer":
      return 42;
    case "boolean":
      return true;
    case "array":
      return [generateExampleFromSchema(schema.items)];
    case "object":
      const example: any = {};
      for (const key in schema.properties) {
        example[key] = generateExampleFromSchema(schema.properties[key]);
      }
      return example;
    default:
      return null;
  }
}
