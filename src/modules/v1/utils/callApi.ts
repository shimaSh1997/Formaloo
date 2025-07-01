import axios from "axios";

export async function getUsers(query: Record<string, any>): Promise<any> {
  try {
    // const params: Record<string,any> = {
    //   ...(size !== undefined && { size }),
    //   ...(roles && roles.length > 0 && { roles }),
    //   ...(gender && { gender }),
    //   ...(statuses && statuses.length > 0 && { statuses }),
    //   ...(name && { name }),
    // };
    // console.log('params in api:::',params)
    const endPoint = `${process.env.GATEWAY_BASE_URL}/api/saga/user`;

    const response = await axios.get(endPoint, { params: query });
    console.log("response dataaaaaaaaaaaaaa", response.data);
    return response.data;
  } catch (err: any) {
    console.error("Error fetching data: ", err.message);
    return false;
  }
}
