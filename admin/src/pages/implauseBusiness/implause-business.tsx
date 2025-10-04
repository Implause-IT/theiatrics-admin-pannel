import React, { useEffect, useRef } from "react";
import { getLeads } from "../../api/leads";
import { Button, InputRef } from "antd";
import { useNavigate } from "react-router-dom";
import { checkAuthentication, getToken } from "../../helper/authHelper";
import { expotToCsv } from "../../helper/exportToCsv";
import { DownloadOutlined } from "@ant-design/icons";
import ImplauseBusinessTable from "../../components/tables/implause-business-table/ImplauseBusinessTable";
import { columns } from "../../components/tables/implause-business-table/ImplauseBusinessTableUtils";

function ImplauseBusiness() {
  const leads = getLeads("business-leads");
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
    expotToCsv(leads.data, "implause-business-leads", generatedColumns);
  }

  return (
    <div className="mx-4">
      <div className="flex justify-between items-center">
        <h1 className="my-8 text-4xl">Implause Business Leads</h1>
        <Button
          type="primary"
          onClick={handleDownload}
          icon={<DownloadOutlined />}
        >
          Download CSV
        </Button>
      </div>
      <ImplauseBusinessTable leads={leads} />
    </div>
  );
}

export default ImplauseBusiness;
