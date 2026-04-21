export interface HttpResponseSchema {
  status: number;
  code: string;
  data: any;
}

const httpResponse = (status: number, code: string, data: any): HttpResponseSchema => ({
  status,
  code,
  data,
});

const httpResponseCode = {
  CREATE_RECORD_SUCCESS: "CREATE_RECORD_SUCCESS",
  UPDATE_RECORD_SUCCESS: "UPDATE_RECORD_SUCCESS",
  DELETE_RECORD_SUCCESS: "DELETE_RECORD_SUCCESS",
  RETRIEVE_RECORD:       "RETRIEVE_RECORD",
  RETRIEVE_RECORD_LIST:  "RETRIEVE_RECORD_LIST",
  RECORD_NOT_FOUND:      "RECORD_NOT_FOUND",
  INTERNAL_SERVER_ERROR: "INTERNAL_SERVER_ERROR",
  BAD_REQUEST:           "BAD_REQUEST",
  UNAUTHORIZED:          "UNAUTHORIZED",
};

export { httpResponse, httpResponseCode };
