import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import CardActionArea from "@mui/material/CardActionArea";
import CardActions from "@mui/material/CardActions";

const Productdetail = () => {
  const { id } = useParams();
  const [product, setproduct] = useState(null);
  useEffect(() => {
    axios.get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => setproduct(res.data));
  }, [id]);

  if (!product) {
    return <h2 className="text-center mt-5">Loading... </h2>;
  }
  return (
    <div>
      <Card
        key={id}
        className="p-2 m-2 "
        sx={{
          maxWidth: "100%",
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
          <div className=" flex items-center justify-center m-5">
            <CardMedia
              component="img"
              image={product.image}
              alt={product.category}
              style={{padding:"2px" , width:"50%"}}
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
              {product.title}
            </Typography>
            <Typography variant="h9" className="line-clamp-2">
              {product.description}
            </Typography>
            <Typography variant="h5">{product.price + " $"}</Typography>
          </CardContent>
        </CardActionArea>

        <CardActions className="d-flex justify-content-center ">
          <Button
            fullWidth
            variant="contained"
            onClick={()=> alert("Purchase completed successfully")}
            sx={{
              backgroundColor: "#eff1f0ff",
              color: "#f54008ff",
              "&:hover": {
                backgroundColor: "#f54008ff",
                color: "#ecebeaff",
              },
            }}
          >
            Add To Cart
          </Button>
        </CardActions>
      </Card>
    </div>
  );
};

export default Productdetail;
