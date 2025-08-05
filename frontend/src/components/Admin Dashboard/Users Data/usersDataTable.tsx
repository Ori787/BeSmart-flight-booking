import React, { useState, useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableFooter,
  TablePagination,
  TableRow,
  Paper,
  Button,
  Typography,
  Box,
} from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import EditIcon from '@mui/icons-material/Edit';
import PersonAddAltIcon from '@mui/icons-material/PersonAddAlt';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { getToken } from '../../../services/tokenStorage';
import useUserClickedHandling from '../userClickedHandling';

interface User {
  _id: string;
  email: string;
}

const UsersDataTable: React.FC = () => {
  const useHandleUserClick = useUserClickedHandling();
  const navigate = useNavigate();

  const [usersList, setUsersList] = useState<User[]>([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const navigateToEditUser = () => {
    navigate('/edituser');
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = getToken();
        const response = await axios.get('/users', {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });
        const data = response.data;
        setUsersList(data);
      } catch (err) {
        console.log('token', getToken());
        console.error('something went wrong');
      }
    };
    fetchData();
  }, []);

  const handleDeleteUsers = async (_id: string) => {
    try {
      await axios.delete(`/users/${_id}`, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${getToken()}`,
        },
      });
      console.log('User deleted successfully');
      setUsersList((prev) => prev.filter((user) => user._id !== _id));
    } catch (err) {
      console.error('Error deleting user:', err);
    }
  };

  const handleChangePage = (_event: React.MouseEvent<HTMLButtonElement> | null, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <TableContainer component={Paper} className="shadow-lg">
      <Table className="min-w-[500px]" aria-label="custom pagination table">
        <TableBody>
          {(rowsPerPage > 0
            ? usersList.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
            : usersList
          ).map((user, index) => (
            <TableRow key={index} className="hover:bg-gray-50">
              <TableCell component="th" scope="row" className="py-4">
                <Typography variant="h6" className="font-bold text-gray-900">
                  Email:
                </Typography>
                <br />
                <span className="text-gray-700">{user.email}</span>
              </TableCell>
              <TableCell className="w-40 text-right">
                <Button
                  onClick={navigateToEditUser}
                  className="text-besmart-primary hover:text-besmart-primary-dark"
                >
                  <EditIcon />
                </Button>
              </TableCell>
              <TableCell className="w-40 text-right">
                <Button
                  onClick={() => handleDeleteUsers(user._id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <DeleteOutlineIcon />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <Box className="flex justify-start">
              <Button
                onClick={useHandleUserClick}
                className="mt-1 ml-1 absolute text-gray-900 hover:text-besmart-primary"
              >
                <PersonAddAltIcon />
              </Button>
            </Box>
            <TablePagination
              className="flex ml-60"
              rowsPerPageOptions={[5, 10, 25, { label: 'All', value: -1 }]}
              colSpan={3}
              count={usersList.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
            />
          </TableRow>
        </TableFooter>
      </Table>
    </TableContainer>
  );
};

export default UsersDataTable; 