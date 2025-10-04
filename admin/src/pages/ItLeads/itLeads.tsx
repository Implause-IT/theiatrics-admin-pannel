import React, { useEffect, useRef } from "react";
import { columns } from "../../components/tables/it-leads-table/ItLeadsTableUtils";
import { getLeads } from "../../api/leads";
import { Button, InputRef } from "antd";
import { useNavigate } from "react-router-dom";
import { checkAuthentication, getToken } from "../../helper/authHelper";
import { expotToCsv } from "../../helper/exportToCsv";
import { DownloadOutlined } from "@ant-design/icons";
import ItLeadsTable from "../../components/tables/it-leads-table/ItLeadsTable";

function ItLeads() {
  const leads = getLeads("it-leads");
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
    expotToCsv(leads.data, "it-leads", generatedColumns);
  }

  return (
    <div className="mx-4">
      <div className="flex justify-between items-center">
        <h1 className="my-8 text-4xl">IT Leads</h1>
        <Button
          type="primary"
          onClick={handleDownload}
          icon={<DownloadOutlined />}
        >
          Download CSV
        </Button>
      </div>
      <ItLeadsTable leads={leads} />
    </div>
  );
}

export default ItLeads;
