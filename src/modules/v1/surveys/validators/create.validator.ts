// import { repository } from "../../../../main";
// import * as Yup from "yup";
// import { FlowEntity } from "../survey.entity";
// export const createFlowSchema = Yup.object()
//   .shape({
//     title: Yup.string()
//       .required("Title is required")
//       .test("unique", "This title is not unique", async (title) => {
//         const repo = repository.getRepository(FlowEntity);
//         const flow = await repo.findOne({ 
// 			withDeleted: true,
// 			where: { 
// 			title:title
// 		 } });
//         return !flow?.id;
//       }),
//     serviceId: Yup.string().uuid().required("Title is required"),
//   })
//   .noUnknown();
