import React, { useRef } from "react";
import { SearchOutlined } from "@ant-design/icons";
import type { InputRef, TableColumnsType, TableColumnType } from "antd";
import { Button, Input, Space, Table } from "antd";
import type { FilterDropdownProps } from "antd/es/table/interface";
import dayjs from "dayjs";
import { LeadType } from "./InteriorLeadsTable";

type DataIndex = keyof LeadType;

// Utility functions for search and reset
const handleSearch = (
  selectedKeys: string[],
  confirm: FilterDropdownProps["confirm"],
  dataIndex: DataIndex
) => {
  confirm();
};

const handleReset = (clearFilters: () => void) => {
  clearFilters();
};

// Function to get column search properties
const getColumnSearchProps = (
  dataIndex: DataIndex,
  searchInput: React.RefObject<InputRef>
): TableColumnType<LeadType> => ({
  filterDropdown: ({
    setSelectedKeys,
    selectedKeys,
    confirm,
    clearFilters,
    close,
  }) => (
    <div style={{ padding: 8 }} onKeyDown={(e) => e.stopPropagation()}>
      <Input
        ref={searchInput}
        placeholder={`Search ${dataIndex}`}
        value={selectedKeys[0]}
        onChange={(e) =>
          setSelectedKeys(e.target.value ? [e.target.value] : [])
        }
        onPressEnter={() =>
          handleSearch(selectedKeys as string[], confirm, dataIndex)
        }
        style={{ marginBottom: 8, display: "block" }}
      />
      <Space>
        <Button
          type="primary"
          onClick={() =>
            handleSearch(selectedKeys as string[], confirm, dataIndex)
          }
          icon={<SearchOutlined />}
          size="small"
          style={{ width: 90 }}
        >
          Search
        </Button>
        <Button
          onClick={() => clearFilters && handleReset(clearFilters)}
          size="small"
          style={{ width: 90 }}
        >
          Reset
        </Button>
        <Button
          type="link"
          size="small"
          onClick={() => {
            close();
          }}
        >
          Close
        </Button>
      </Space>
    </div>
  ),
  filterIcon: (filtered: boolean) => (
    <SearchOutlined style={{ color: filtered ? "#1677ff" : undefined }} />
  ),
  onFilter: (value, record) =>
    record[dataIndex]
      .toString()
      .toLowerCase()
      .includes((value as string).toLowerCase()),
  onFilterDropdownOpenChange: (visible) => {
    if (visible) {
      setTimeout(() => searchInput.current?.select(), 100);
    }
  },
  render: (text) => text,
});

// Exportable columns
export const columns: (
  searchInput: React.RefObject<InputRef>
) => TableColumnsType<LeadType> = (searchInput) => [
  {
    title: "No.",
    dataIndex: "no",
    key: "no",
    render: (_: any, __: LeadType, index: number) => index + 1,
  },
  {
    title: "Name",
    dataIndex: "name",
    key: "name",
    ...getColumnSearchProps("name", searchInput),
  },
  {
    title: "Want For",
    dataIndex: "wantFor",
    key: "wantFor",
    ...getColumnSearchProps("wantFor", searchInput),
  },
  {
    title: "Phone",
    dataIndex: "phone",
    key: "phone",
    ...getColumnSearchProps("phone", searchInput),
  },
  {
    title: "Email",
    dataIndex: "email",
    key: "email",
    ...getColumnSearchProps("email", searchInput),
  },
  {
    title: "Property Configuration",
    dataIndex: "configuration",
    key: "configuration",
  },
  {
    title: "Address",
    dataIndex: "address",
    key: "address",
  },
  {
    title: "Pincode",
    dataIndex: "pincode",
    key: "pincode",
  },
  {
    title: "Created At",
    dataIndex: "createdAt",
    key: "createdAt",
    render: (_, data) => {
      return (
        <span className="block">
          {dayjs(data.createdAt).format("MMM D, YYYY h:mm A")}
        </span>
      );
    },
  },
];
