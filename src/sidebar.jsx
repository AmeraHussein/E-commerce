import React from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Button from "@mui/material/Button";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import InboxIcon from "@mui/icons-material/MoveToInbox";
import MailIcon from "@mui/icons-material/Mail";
import { MDBIcon } from "mdb-react-ui-kit";
import IconButton from "@mui/material/IconButton";
import { Link } from "react-router-dom";


const Sidebar = () => {
  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  // الصفحات اللى هينتقل ليها
  const pages = [
    {text:"All Products", path:"/products"},
    {text:"Jewellerry", path:"/jewellery"},
    {text:"Clothes", path:"/clothes"},
    {text:"Electronics", path:"/electronics"}
  ];
  const DrawerList = (
    <Box
      sx={{ width: 250 }}
      role="presentation"
      onClick={toggleDrawer(false)}
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <List>
        {pages.map((item)=>(
            <ListItem
              key={item.text}
              style={{width:"100%" , display:"flex", justifyContent:"center", alignItems:"center"}}
              sx={{ "&:hover": {  bgcolor: "#f54008ff" ,
                "& .MuiListItemText-primary":{color:"white"}
              } }}
            >
              <ListItemButton
              component={Link}
              to={item.path}
              sx={{color:"#f54008ff" }}
                >
                <ListItemText primary={item.text} 
                sx={{fontWeight:"bold"}}/>
              </ListItemButton>
            </ListItem>
          )
        )}
      </List>
    </Box>
  );
  return (
    <div>
      <Button
        onClick={toggleDrawer(true)}
        sx={{
          margin: "10px",
          "&:hover": {
            bgcolor: "#e14e2d", // لون أغمق عند الـ hover   
            color:"white"
          },
        }}
      >
        <MDBIcon
          fas
          icon="align-justify"
          className="ms-1"
          size="2x"
          style={{ color: "white" }}
        />
      </Button>

      <Drawer open={open} onClose={toggleDrawer(false)}>
        {DrawerList}
      </Drawer>
    </div>
  );
};

export default Sidebar;
