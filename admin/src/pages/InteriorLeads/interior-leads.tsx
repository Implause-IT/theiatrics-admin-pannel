import React, { useEffect, useRef } from "react";
import InteriorLeadsTable from "../../components/tables/interior-table/InteriorLeadsTable";
import { getLeads } from "../../api/leads";
import { Button, InputRef } from "antd";
import { DownloadOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { checkAuthentication, getToken } from "../../helper/authHelper";
import { expotToCsv } from "../../helper/exportToCsv";
import { columns } from "../../components/tables/interior-table/interiorTableUtils";

function InteriorLeads() {
  const leads = getLeads("interior-leads");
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
    expotToCsv(leads.data, "interior-leads", generatedColumns);
  }

  return (
    <div className="mx-4">
      <div className="flex justify-between items-center">
        <h1 className="my-8 text-4xl">Interior Leads</h1>
        <Button
          type="primary"
          onClick={handleDownload}
          icon={<DownloadOutlined />}
        >
          Download CSV
        </Button>
      </div>
      <InteriorLeadsTable leads={leads} />
    </div>
  );
}
export default InteriorLeads;
