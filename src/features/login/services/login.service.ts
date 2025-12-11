import type { LoginData } from "../../../entities/login/model";

import fetchRequest from "../../../shared/lib/fetchRequest";

const url: string = "https://dev.miners.guru/api/v1/accounts/login";

export const fetchLogin = async (data: LoginData) => {
  const response = await fetchRequest(
    url,
    {
      method: "POST",
      body: JSON.stringify(data)
    }
  );

  return response;
}