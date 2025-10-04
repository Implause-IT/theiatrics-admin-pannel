import React, { useEffect, useRef } from "react";
import InteriorLeadsTable from "../../components/tables/interior-table/InteriorLeadsTable";
import { getLeads } from "../../api/leads";
import { Button, InputRef } from "antd";
import { DownloadOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { checkAuthentication, getToken } from "../../helper/authHelper";
import { expotToCsv } from "../../helper/exportToCsv";
import TheatricsLeadsTable from "../../components/tables/theatrics-table/theatricsLeadsTable";
import { columns } from "../../components/tables/theatrics-table/theatricsTableUtils";

function TheatricsLeads() {
  const leads = getLeads("theatrics-leads");
  const refInput = useRef<InputRef>(null);

  const navigate = useNavigate();
  const token = getToken();

  useEffect(() => {
    if (token) {
      checkAuthentication()
        .then((isAuth) => {
          if (!isAuth) {
            localStorage.removeItem("token");
            navigate("/login");
          }
        })
        .catch((error) => {
          throw error;
        });
    } else {
      navigate("/login");
    }
  }, []);

  const generatedColumns = columns(refInput);
  function handleDownload() {
    expotToCsv(leads.data, "theatrics-leads", generatedColumns);
  }

  return (
    <div className="mx-4">
      <div className="flex justify-between items-center">
        <h1 className="my-8 text-4xl">Theatrics Leads</h1>
        <Button
          type="primary"
          onClick={handleDownload}
          icon={<DownloadOutlined />}
        >
          Download CSV
        </Button>
      </div>
      <TheatricsLeadsTable leads={leads} />
    </div>
  );
}
export default TheatricsLeads;
