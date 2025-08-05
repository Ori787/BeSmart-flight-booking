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
import AddLocationAltIcon from '@mui/icons-material/AddLocationAlt';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { getToken } from '../../../services/tokenStorage';
import useDestinationClickedHandling from './destinationClickedHandling';

interface Destination {
  _id: string;
  Destination: string;
}

const CustomPaginationActionsTable: React.FC = () => {
  const useHandleDestinationClick = useDestinationClickedHandling();
  const navigate = useNavigate();

  const navigateToEditDestination = () => {
    navigate('/editdestination');
  };

  const [destinationList, setDestinationList] = useState<Destination[]>([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = getToken();
        const response = await axios.get('/destinations', {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });
        const data = response.data;
        setDestinationList(data);
      } catch (err) {
        console.log('token', getToken());
        console.error('error', err);
      }
    };
    fetchData();
  }, []);

  const handleDeleteDestination = async (_id: string) => {
    const deleteURL = process.env['REACT_APP_SERVER_BASE_URL'];
    try {
      await axios.delete(`${deleteURL}/destinations/${_id}`, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${getToken()}`,
        },
      });
      console.log('Destination deleted successfully');
      setDestinationList((prev) => prev.filter((dest) => dest._id !== _id));
    } catch (err) {
      console.error('Error deleting destination:', err);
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
            ? destinationList.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
            : destinationList
          ).map((destination, index) => (
            <TableRow key={index} className="hover:bg-gray-50">
              <TableCell component="th" scope="row" className="py-4">
                <div>
                  <Typography variant="h6" className="font-bold text-gray-900">
                    Destination:
                  </Typography>
                  <br />
                  <span className="text-gray-700">{destination.Destination}</span>
                </div>
              </TableCell>
              <TableCell className="w-40 text-right">
                <Button
                  onClick={navigateToEditDestination}
                  className="text-besmart-primary hover:text-besmart-primary-dark"
                >
                  <EditIcon />
                </Button>
              </TableCell>
              <TableCell className="w-40 text-right">
                <Button
                  onClick={() => handleDeleteDestination(destination._id)}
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
                onClick={useHandleDestinationClick}
                className="mt-1 ml-1 absolute text-gray-900 hover:text-besmart-primary"
              >
                <AddLocationAltIcon />
              </Button>
            </Box>
            <TablePagination
              className="flex ml-60"
              rowsPerPageOptions={[5, 10, 25, { label: 'All', value: -1 }]}
              colSpan={3}
              count={destinationList.length}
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

export default CustomPaginationActionsTable; 