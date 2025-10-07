import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import CardActionArea from "@mui/material/CardActionArea";
import CardActions from "@mui/material/CardActions";
import Productdetail from "./productdetail";
import { Link } from "react-router-dom";

const Products = () => {
  const [jewelery, setjewelery] = useState([]);
  const [electronics, setelectronics] = useState([]);
  const [men, setmen] = useState([]);
  const [women, setwomen] = useState([]);

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products").then((res) => {
      const jewelery = res.data.filter((item) => item.category === "jewelery");
      const electronics = res.data.filter(
        (item) => item.category === "electronics"
      );
      const men = res.data.filter((item) => item.category === "men's clothing");
      const women = res.data.filter(
        (item) => item.category === "women's clothing"
      );

      setjewelery(jewelery);
      setelectronics(electronics);
      setmen(men);
      setwomen(women);
    });
  }, []);
  return (
    <section>
      {/* jewelery */}
      <div style={{marginBottom:"50px"}}>
        <h1
          className="m-4 text-orange-600 text-align-center  "
          style={{
            border: "2px solid #ee653cff",
            padding: "3px",
            borderRadius: "10px",
          }}
        >
          Jewelery
        </h1>
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 d-flex flex-column align-center">
          <div className="d-flex flex-row flex-wrap justify-content-center align-items-center">
            {jewelery.map((item, index) => {
              return (
                <>
                  <Card
                    key={item.id}
                    className="p-2 m-2 "
                    sx={{
                      maxWidth: 300,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      backgroundColor: "#db3503ff",
                    }}
                  >
                    {/* صورة المنتج */}
                    <CardActionArea>
                      <div className="h-48 flex items-center justify-center m-5">
                        <CardMedia
                          fullWidth
                          fullHeight
                          component="img"
                          image={item.image}
                          alt={item.category}
                          className="max-h-64 object-contain p-2"
                        />
                      </div>

                      {/* تفاصيل المنتج */}
                      <CardContent sx={{ color: "white" }}>
                        <Typography
                          gutterBottom
                          variant="div"
                          component="div"
                          noWrap
                          sx={{ fontSize: "20px ", fontWeight: 700 }}
                        >
                          {item.title}
                        </Typography>
                        <Typography variant="h9" className="line-clamp-2">
                          {item.description}
                        </Typography>
                        <Typography variant="h5">
                          {item.price + " $"}
                        </Typography>
                      </CardContent>
                    </CardActionArea>

                    <CardActions className="d-flex justify-content-center ">
                      <Button
                        fullWidth
                        variant="contained"
                        component={Link}
                        to={`/product/${item.id}`}
                        sx={{
                          backgroundColor: "#eff1f0ff",
                          color: "#f54008ff",
                          "&:hover": {
                            backgroundColor: "#f54008ff",
                            color: "#ecebeaff",
                          },
                        }}
                      >
                        Buy Now
                      </Button>
                    </CardActions>
                  </Card>
                </>
              );
            })}
          </div>
        </section>
      </div>

      {/* electronics */}
      <div style={{marginBottom:"50px"}}>
        <h1
          className="m-4 text-orange-600 text-align-center  "
          style={{
            border: "2px solid #ee653cff",
            padding: "3px",
            borderRadius: "10px",
          }}
        >
          Electronics
        </h1>
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 d-flex flex-column align-center">
          <div className="d-flex flex-row flex-wrap justify-content-center align-items-center">
            {electronics.map((item, index) => {
              return (
                <>
                  <Card
                    key={item.id}
                    className="p-2 m-2 "
                    sx={{
                      maxWidth: 300,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      backgroundColor: "#db3503ff",
                    }}
                  >
                    {/* صورة المنتج */}
                    <CardActionArea>
                      <div className="h-48 flex items-center justify-center m-5">
                        <CardMedia
                          fullWidth
                          fullHeight
                          component="img"
                          image={item.image}
                          alt={item.category}
                          className="max-h-64 object-contain p-2"
                        />
                      </div>

                      {/* تفاصيل المنتج */}
                      <CardContent sx={{ color: "white" }}>
                        <Typography
                          gutterBottom
                          variant="div"
                          component="div"
                          noWrap
                          sx={{ fontSize: "20px ", fontWeight: 700 }}
                        >
                          {item.title}
                        </Typography>
                        <Typography variant="h9" className="line-clamp-2">
                          {item.description}
                        </Typography>
                        <Typography variant="h5">
                          {item.price + " $"}
                        </Typography>
                      </CardContent>
                    </CardActionArea>

                    <CardActions className="d-flex justify-content-center ">
                      <Button
                        fullWidth
                        variant="contained"
                        component={Link}
                        to={`/product/${item.id}`}
                        sx={{
                          backgroundColor: "#eff1f0ff",
                          color: "#f54008ff",
                          "&:hover": {
                            backgroundColor: "#f54008ff",
                            color: "#ecebeaff",
                          },
                        }}
                      >
                        Buy Now
                      </Button>
                    </CardActions>
                  </Card>
                </>
              );
            })}
          </div>
        </section>
      </div>

      {/* Men */}
      <div style={{marginBottom:"50px"}}>
        <h1
          className="m-4 text-orange-600 text-align-center  "
          style={{
            border: "2px solid #ee653cff",
            padding: "3px",
            borderRadius: "10px",
          }}
        >
          Men's Clothing
        </h1>
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 d-flex flex-column align-center">
          <div className="d-flex flex-row flex-wrap justify-content-center align-items-center">
            {men.map((item, index) => {
              return (
                <>
                  <Card
                    key={item.id}
                    className="p-2 m-2 "
                    sx={{
                      maxWidth: 300,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      backgroundColor: "#db3503ff",
                    }}
                  >
                    {/* صورة المنتج */}
                    <CardActionArea>
                      <div className="h-48 flex items-center justify-center m-5">
                        <CardMedia
                          fullWidth
                          fullHeight
                          component="img"
                          image={item.image}
                          alt={item.category}
                          className="max-h-64 object-contain p-2"
                        />
                      </div>

                      {/* تفاصيل المنتج */}
                      <CardContent sx={{ color: "white" }}>
                        <Typography
                          gutterBottom
                          variant="div"
                          component="div"
                          noWrap
                          sx={{ fontSize: "20px ", fontWeight: 700 }}
                        >
                          {item.title}
                        </Typography>
                        <Typography variant="h9" className="line-clamp-2">
                          {item.description}
                        </Typography>
                        <Typography variant="h5">
                          {item.price + " $"}
                        </Typography>
                      </CardContent>
                    </CardActionArea>

                    <CardActions className="d-flex justify-content-center ">
                      <Button
                        fullWidth
                        variant="contained"
                        component={Link}
                        to={`/product/${item.id}`}
                        sx={{
                          backgroundColor: "#eff1f0ff",
                          color: "#f54008ff",
                          "&:hover": {
                            backgroundColor: "#f54008ff",
                            color: "#ecebeaff",
                          },
                        }}
                      >
                        Buy Now
                      </Button>
                    </CardActions>
                  </Card>
                </>
              );
            })}
          </div>
        </section>
      </div>

      {/* Women */}
      <div style={{marginBottom:"50px"}}>
        <h1
          className="m-4 text-orange-600 text-align-center  "
          style={{
            border: "2px solid #ee653cff",
            padding: "3px",
            borderRadius: "10px",
          }}
        >
          Women's Clothing
        </h1>
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 d-flex flex-column align-center">
          <div className="d-flex flex-row flex-wrap justify-content-center align-items-center">
            {women.map((item, index) => {
              return (
                <>
                  <Card
                    key={item.id}
                    className="p-2 m-2 "
                    sx={{
                      maxWidth: 300,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      backgroundColor: "#db3503ff",
                    }}
                  >
                    {/* صورة المنتج */}
                    <CardActionArea>
                      <div className="h-48 flex items-center justify-center m-5">
                        <CardMedia
                          fullWidth
                          fullHeight
                          component="img"
                          image={item.image}
                          alt={item.category}
                          className="max-h-64 object-contain p-2"
                        />
                      </div>

                      {/* تفاصيل المنتج */}
                      <CardContent sx={{ color: "white" }}>
                        <Typography
                          gutterBottom
                          variant="div"
                          component="div"
                          noWrap
                          sx={{ fontSize: "20px ", fontWeight: 700 }}
                        >
                          {item.title}
                        </Typography>
                        <Typography variant="h9" className="line-clamp-2">
                          {item.description}
                        </Typography>
                        <Typography variant="h5">
                          {item.price + " $"}
                        </Typography>
                      </CardContent>
                    </CardActionArea>

                    <CardActions className="d-flex justify-content-center ">
                      <Button
                        fullWidth
                        variant="contained"
                        component={Link}
                        to={`/product/${item.id}`}
                        sx={{
                          backgroundColor: "#eff1f0ff",
                          color: "#f54008ff",
                          "&:hover": {
                            backgroundColor: "#f54008ff",
                            color: "#ecebeaff",
                          },
                        }}
                      >
                        Buy Now
                      </Button>
                    </CardActions>
                  </Card>
                </>
              );
            })}
          </div>
        </section>
      </div>
    </section>
  );
};

export default Products;
