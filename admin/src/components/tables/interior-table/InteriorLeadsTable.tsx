import React, { useRef } from "react";
import type { InputRef } from "antd";
import { Table } from "antd";

import {
  QueryObserverLoadingResult,
  QueryObserverPendingResult,
  QueryObserverSuccessResult,
} from "@tanstack/react-query";
import { columns } from "./interiorTableUtils";

export interface LeadType {
  key: string;
  name: string;
  wantFor: string;
  phone: string;
  email: string;
  configuration: string;
  pincode: string;
  createdAt: string;
}

type Props = {
  leads:
    | QueryObserverSuccessResult<any, Error>
    | QueryObserverLoadingResult<any, Error>
    | QueryObserverPendingResult<any, Error>;
};

function InteriorLeadsTable({ leads }: Props) {
  const searchInput = useRef<InputRef>(null);

  return (
    <Table
      rowKey="id"
      columns={columns(searchInput)}
      dataSource={leads.data}
      loading={leads.isLoading}
    />
  );
}

export default InteriorLeadsTable;
