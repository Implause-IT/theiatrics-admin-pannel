import { TableColumnsType } from "antd";
import { LeadType } from "../components/tables/interior-table/InteriorLeadsTable";
import dayjs from "dayjs";

export type Data = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  forSelf: string;
  diagnosed: string;
  state: string;
  leadId: string;
  campaignId: string;
  systemIp: string;
};
export function expotToCsv(data: Data[], fileName: string, columns) {
  const headers = columns.map((column) => column.title).join(",");

  const rows = data
    .map((item, index) => {
      const row = columns.map((column) => {
        if (column.dataIndex === "no") {
          return index + 1;
        }
        if (column.dataIndex === "createdAt") {
          return dayjs(item[column.dataIndex]).format("MMM D, YYYY h:mm A");
        }
        return item[column.dataIndex];
      });
      return row.join(","); // Join the values with a comma
    })
    .join("\n"); // Join the rows with a newline

  const csvData = `${headers}\n${rows}`;

  const blob = new Blob([csvData], { type: "text/csv" });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.setAttribute("href", url);
  a.setAttribute("download", `${fileName}`);
  a.click();
}
