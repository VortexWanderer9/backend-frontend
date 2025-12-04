import express from 'express';
import cors from 'cors';
const app = express()
const PORT = 3000

app.use(cors());

app.get('/api/user', (req, res) => {
  const dummyUser =[
  {
    "id": "1",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "profileImage": "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg",
    "address": {
      "street": "123 Elm St",
      "city": "Somewhere",
      "postalCode": "12345"
    }
  },
  {
    "id": "2",
    "name": "Jane Smith",
    "email": "jane.smith@example.com",
    "profileImage": "https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg",
    "address": {
      "street": "456 Oak Rd",
      "city": "Nowhere",
      "postalCode": "67890"
    }
  },
  {
    "id": "3",
    "name": "Michael Johnson",
    "email": "michael.johnson@example.com",
    "profileImage": "https://images.pexels.com/photos/1081685/pexels-photo-1081685.jpeg",
    "address": {
      "street": "789 Pine Ave",
      "city": "Anywhere",
      "postalCode": "11223"
    }
  },
  {
    "id": "4",
    "name": "Sarah Lee",
    "email": "sarah.lee@example.com",
    "profileImage": "https://images.pexels.com/photos/1462980/pexels-photo-1462980.jpeg",
    "address": {
      "street": "101 Maple Dr",
      "city": "Dreamland",
      "postalCode": "33445"
    }
  },
  {
    "id": "5",
    "name": "David Brown",
    "email": "david.brown@example.com",
    "profileImage": "https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg",
    "address": {
      "street": "202 Birch Blvd",
      "city": "Mystic Town",
      "postalCode": "55667"
    }
  },
  {
    "id": "6",
    "name": "Emily White",
    "email": "emily.white@example.com",
    "profileImage": "https://images.pexels.com/photos/3764119/pexels-photo-3764119.jpeg",
    "address": {
      "street": "303 Cedar Ln",
      "city": "Utopia",
      "postalCode": "88990"
    }
  },
  {
    "id": "7",
    "name": "Christopher Harris",
    "email": "christopher.harris@example.com",
    "profileImage": "https://images.pexels.com/photos/1153334/pexels-photo-1153334.jpeg",
    "address": {
      "street": "404 Willow Way",
      "city": "Paradise City",
      "postalCode": "22334"
    }
  },
  {
    "id": "8",
    "name": "Olivia Clark",
    "email": "olivia.clark@example.com",
    "profileImage": "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
    "address": {
      "street": "505 Ash St",
      "city": "Lakeside",
      "postalCode": "77889"
    }
  }
]
    res.json(dummyUser);
});


app.listen(PORT, () =>{
    console.log(`server is running at ${PORT}`);
    
})

