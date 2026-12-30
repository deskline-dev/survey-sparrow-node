/**
 * Survey Sparrow through Deskline. One property per resource the Deskline
 * coverage data lists for this connector, each speaking unified
 * dispatch. Bind to an end user with the client's `forConsumer`.
 */
import type { DispatchTransport } from "./dispatch";
import { RecordsResource } from "./records";

export class SurveySparrowConnector {
  readonly records: RecordsResource;

  constructor(transport: DispatchTransport, consumerId?: string) {
    this.records = new RecordsResource(transport, consumerId);
  }
}

/** Resources and operations for Survey Sparrow, from Deskline coverage. */
export const RESOURCES = [
  {
    "resource": "records",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  }
] as const;
