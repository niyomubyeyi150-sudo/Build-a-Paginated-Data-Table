
import { api } from "./client";

const FIELDS =
  "firstName,lastName,email,phone,age,gender,company,address,image";

export async function fetchUsers({
  page = 1,
  pageSize = 10,
  sortBy,
  order,
  q = "",
  gender = "",
}) {
  // Calculate how many users to skip
  const skip = (page - 1) * pageSize;

  // Prepare the common API parameters
  const params = {
    limit: pageSize,
    skip,
    select: FIELDS,
  };

  // Add sorting when provided
  if (sortBy && order) {
    params.sortBy = sortBy;
    params.order = order;
  }

  // Choose the correct endpoint
  let endpoint = "/users";

  if (q.trim()) {
    endpoint = "/users/search";
    params.q = q.trim();
  } else if (gender) {
    endpoint = "/users/filter";
    params.key = "gender";
    params.value = gender;
  }

  // Send the API request
  const response = await api.get(endpoint, { params });

  // Return the API data
  return response.data;
}
