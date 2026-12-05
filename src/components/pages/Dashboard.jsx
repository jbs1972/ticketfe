import { useState } from "react";
import useAuth from "../../hooks/useAuth";
import useTickets from "../../hooks/useTickets";
import { formatDateTime } from "../../utilities/ticketHelpers";
import Table from "../common/Table";
import Pagination from "../common/Pagination";

const ITEMS_PER_PAGE = 10;

const Dashboard = () => {
  const { user } = useAuth();
  const isSuperAdmin = user?.role === "superadmin";
  const { tickets, loading } = useTickets();
  const [currentPage, setCurrentPage] = useState(1);

  const currentTickets = tickets.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const columns = [
    {
      key: "slNo",
      header: "Sl No.",
      headerClassName: "text-center",
      cellClassName: "text-center",
      width: "w-20",
      render: (_, index) => (currentPage - 1) * ITEMS_PER_PAGE + index + 1,
    },
    { key: "priority", header: "Priority" },
    { key: "status", header: "Status" },
    {
      key: "createdAt",
      header: "Created at",
      render: (t) => formatDateTime(t.createdAt),
    },
    {
      key: "createdBy",
      header: "Created by",
      render: (t) => t.createdByName || "—",
    },
    {
      key: "projectName",
      header: "Project Name",
      render: (t) => t.projectName || "—",
    },
    {
      key: "commentCount",
      header: "No. of comments",
      headerClassName: "text-center",
      cellClassName: "text-center",
      render: (t) => t.commentCount ?? 0,
    },
    ...(isSuperAdmin
      ? [
          {
            key: "companyName",
            header: "Company",
            render: (t) => t.companyName || "—",
          },
        ]
      : []),
  ];

  const showBlankState =
    !loading && user?.role === "user" && tickets.length === 0;

  return (
    <div>
      {!isSuperAdmin && user?.companyName && (
        <h2 className="mb-4 text-xl font-semibold text-gray-900">
          {user.companyName}
        </h2>
      )}

      {showBlankState ? (
        <div className="rounded-lg border border-dashed border-gray-300 py-16 text-center">
          <p className="text-sm font-medium text-gray-700">
            No tickets or projects allocated to you yet
          </p>
          <p className="mt-1 text-xs text-gray-500">
            Tickets will appear here once they are allocated to you.
          </p>
        </div>
      ) : (
        <>
          <Table
            columns={columns}
            data={currentTickets}
            loading={loading}
            emptyMessage="No tickets found"
          />
          <Pagination
            currentPage={currentPage}
            totalItems={tickets.length}
            itemsPerPage={ITEMS_PER_PAGE}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </div>
  );
};

export default Dashboard;
