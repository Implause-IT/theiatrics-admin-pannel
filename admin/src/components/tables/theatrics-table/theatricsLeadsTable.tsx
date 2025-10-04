import React, { useRef } from "react";
import type { InputRef } from "antd";
import { Table } from "antd";

import {
  QueryObserverLoadingResult,
  QueryObserverPendingResult,
  QueryObserverSuccessResult,
} from "@tanstack/react-query";
import { columns } from "./theatricsTableUtils";

export interface LeadType {
  key: string;
  name: string; // Your Name
  email: string; // Your Email
  phone: string; // Phone Number
  subject: string; // Subject
  message: string; // Your Message
  monthlyInsuranceCollection: string; // Monthly Insurance Collection
  speciality: string; // Speciality
  createdAt: string; // Created At
}

type Props = {
  leads:
    | QueryObserverSuccessResult<any, Error>
    | QueryObserverLoadingResult<any, Error>
    | QueryObserverPendingResult<any, Error>;
};

function TheatricsLeadsTable({ leads }: Props) {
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

export default TheatricsLeadsTable;
