import {
  QueryObserverLoadingResult,
  QueryObserverPendingResult,
  QueryObserverSuccessResult,
} from "@tanstack/react-query";
import { InputRef, Table } from "antd";
import React from "react";
import { useRef } from "react";
import { columns } from "./ImplauseBusinessTableUtils";

export interface LeadType {
  key: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  message: string;
  createdAt: string;
}

type Props = {
  leads:
    | QueryObserverSuccessResult<any, Error>
    | QueryObserverLoadingResult<any, Error>
    | QueryObserverPendingResult<any, Error>;
};
function ImplauseBusinessTable({ leads }: Props) {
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
export default ImplauseBusinessTable;
