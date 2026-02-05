import { useContext, useEffect, useState, useMemo, useCallback } from 'react'
import { useOutletContext } from 'react-router-dom'
import { ComplexContext } from '../../contexts/complex-context.jsx'

import Filter from './filter.jsx'
import SearchInput from './search-input.jsx'
import TableHeader from './table-header.jsx'
import TableRow from './table-row.jsx'
import NewModalButton from './new-modal-button.jsx'
import ReportButton from './report-button.jsx'
import ProfileButton from './profile-button.jsx'
import LoadingSpinner from '../login/loading-spinner.jsx'
import CreateCustomer from '../modals/create-customer.jsx'
import CreateEmployee from '../modals/create-employee.jsx'
import CreateComplex from '../modals/create-complex.jsx'
import CustomerDetail from "../modals/customer-detail.jsx"
import ComplexDetail from '../modals/complex-detail.jsx'
import EmployeeDetail from '../modals/employee-detail.jsx'

import { PATHS, MembersColumns, StaffColumns, HeadquartersColumns } from '../../lib/const.js'
import useGetCustomers from '../../hooks/useGetCustomers.jsx'
import useGetEmployees from '../../hooks/useGetEmployees.jsx'

function Table() {
  const [selectedMainFilter, setSelectedMainFilter] = useState([]);
  const [mainFilter, setMainFilter] = useState("all");
  const [subFilter, setSubFilter] = useState([]);
  const [selectedSubFilter, setSelectedSubFilter] = useState(null);
  const [tableData, setTableData] = useState([]);
  const [initialTableData, setInitialTableData] = useState([]);
  const [search, setSearch] = useState("");
  const [createModal, setCreateModal] = useState(false);
  const [tableHeaderInfo, setTableHeaderInfo] = useState(MembersColumns);
  const [editModal, setEditModal] = useState(false)
  const [ID, setID] = useState(null)
  const [refresh, setRefresh] = useState(false)

  const pathname = useOutletContext();

  const { complexes } = useContext(ComplexContext);
  const { customers, rawCustomers } = useGetCustomers(refresh);
  const { employees, rawEmployees } = useGetEmployees(refresh);

  // Función de filtrado memoizada
  const filterData = useCallback((dataToFilter) => {
    let filteredData = [...dataToFilter];

    if (mainFilter === "activity" && selectedSubFilter && selectedSubFilter !== "all") {
      filteredData = filteredData.filter((data) => data.activity === selectedSubFilter);
    } else if (mainFilter === "membership" && selectedSubFilter && selectedSubFilter !== "all") {
      filteredData = filteredData.filter((data) => data.membershipType === selectedSubFilter);
    } else if (mainFilter === "status" && selectedSubFilter && selectedSubFilter !== "all") {
      filteredData = filteredData.filter((data) => data.status === selectedSubFilter);
    } else if (mainFilter === "role" && selectedSubFilter && selectedSubFilter !== "all") {
      filteredData = filteredData.filter((data) => data.role === selectedSubFilter);
    }

    if (search) {
      filteredData = filteredData.filter((data) => {
        if (pathname !== PATHS.HEADQUARTERS) {
          return data.dni?.toLowerCase().includes(search.toLowerCase());
        }
        return data.cuit?.toLowerCase().includes(search.toLowerCase());
      });
    }
    return filteredData;
  }, [mainFilter, selectedSubFilter, search, pathname]);

  // Efecto para actualizar datos según la ruta
  useEffect(() => {
    if (pathname === PATHS.HOME) {
      setTableHeaderInfo(MembersColumns);
      setInitialTableData(customers);
      setSelectedMainFilter(['activity', 'membership']);
    } else if (pathname === PATHS.STAFF) {
      setTableHeaderInfo(StaffColumns);
      setInitialTableData(employees);
      setSelectedMainFilter(['status', 'role']);
    } else if (pathname === PATHS.HEADQUARTERS) {
      setTableHeaderInfo(HeadquartersColumns);
      setInitialTableData(complexes);
      setSelectedMainFilter([]);
    }
  }, [pathname, customers, employees, complexes]);

  // Efecto separado para filtrar datos
  useEffect(() => {
    const filteredData = filterData(initialTableData);
    setTableData(filteredData);
  }, [filterData, initialTableData]);

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  const handleChangeMainFilter = useCallback((e) => {
    const value = e.target.value;
    setMainFilter(value);
    
    if (value === "all") {
      setSubFilter([]);
      setSelectedSubFilter(null);
      return;
    }
    
    const filterMap = {
      activity: 'activity',
      membership: 'membershipType',
      status: 'status',
      role: 'role'
    };
    
    if (filterMap[value]) {
      const uniqueValues = Array.from(
        new Set(initialTableData.map((data) => data[filterMap[value]]).filter(Boolean))
      );
      setSubFilter(uniqueValues);
      setSelectedSubFilter(null);
    }
  }, [initialTableData]);

  const handleSubFilter = useCallback((e) => {
    setSelectedSubFilter(e.target.value === "all" ? null : e.target.value);
  }, []);

  const handleCreateModal = useCallback(() => {
    setCreateModal((prev) => !prev);
  }, []);

  const handleEditModal = useCallback(() => {
    setEditModal((prev) => !prev);
  }, []);

  const handleRefresh = useCallback(() => {
    setRefresh((prev) => !prev);
  }, []);

  const chooseCreteModal = (pathname) => {
    if (pathname === PATHS.HEADQUARTERS) {
      return (<CreateComplex handleCreateModal={handleCreateModal} />)
    } else if (pathname === PATHS.STAFF) {
      return (<CreateEmployee handleCreateModal={handleCreateModal} handleRefresh={handleRefresh} />)
    } else {
      return <CreateCustomer handleCreateModal={handleCreateModal} handleRefresh={handleRefresh} />
    }
  }

  const chooseEditModal = (pathname) => {
    if (pathname === PATHS.HEADQUARTERS) {
      const [complex] = initialTableData.filter((complex) => complex.cuit === ID);
      return (<ComplexDetail handleEditModal={handleEditModal} complexToEdit={complex} />)
    } else if (pathname === PATHS.STAFF) {
      const [employee] = rawEmployees.filter((employee) => employee.personalInfo?.dni === ID);
      return (<EmployeeDetail handleEditModal={handleEditModal} handleRefresh={handleRefresh} employeeToEdit={employee} />)
    } else {
      const [customer] = rawCustomers.filter((customer) => customer.personalInfo?.dni === ID);
      return <CustomerDetail handleEditModal={handleEditModal} handleRefresh={handleRefresh} customerToEdit={customer} />
    }
  }

  const chooseReportButtonData = (pathname) => {
    if (pathname === PATHS.HEADQUARTERS) {
      return initialTableData
    } else if (pathname === PATHS.STAFF) {
      return rawEmployees
    } else {
      return rawCustomers
    }
  }

  return (
    <div className="d-flex flex-column h-100" style={{ overflow: 'visible' }}>
      {/* Toolbar */}
      <div className="toolbar-premium" style={{ overflow: 'visible' }}>
        <div className="toolbar-search">
          <SearchInput handleSearch={handleSearch} />
        </div>
        {pathname === PATHS.HEADQUARTERS ? null : (
          <div className="toolbar-actions">
            <Filter filters={selectedMainFilter} handleChange={handleChangeMainFilter} />
            <Filter subfilters={subFilter} handleChange={handleSubFilter} />
          </div>
        )}
        <div className="toolbar-actions">
          <NewModalButton handleCreateModal={handleCreateModal} />
          <ReportButton data={chooseReportButtonData(pathname)} pathname={pathname}/>
          <ProfileButton />
        </div>
      </div>
      
      {/* Table Container */}
      <div className="flex-grow-1 overflow-auto p-4 scrollbar-premium" style={{ position: 'relative', zIndex: 1 }}>
        <div className="table-container-premium">
          <table className="table-premium">
            <TableHeader headers={tableHeaderInfo} />
            <tbody>
              {tableData.length === 0 ? (
                <tr>
                  <td colSpan={tableHeaderInfo.length} className="text-center py-5">
                    <LoadingSpinner size={40} text={"Cargando..."} />
                  </td>
                </tr>
              ) : (
                tableData.map((data, index) => (
                  <TableRow setID={setID} handleEditModal={handleEditModal} data={data} key={index} pathname={pathname} />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      {createModal && chooseCreteModal(pathname)}
      {editModal && chooseEditModal(pathname)}
    </div>
  )
}

export default Table

