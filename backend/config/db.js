import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const rawUri =
      process.env.MONGODB_URI ||
      'mongodb+srv://gmsmain:SwathiChary@cluster0.gcb36ii.mongodb.net/?appName=Cluster0/Gms-Website-Main';
    const dbName = process.env.DB_NAME || 'Gms-Website-Main';

    // Normalize URI if needed to ensure correct db path
    let uri = rawUri.trim();
    if (uri.includes('/?appName=') && uri.includes(`/${dbName}`)) {
      uri = uri.replace(`/${dbName}`, '');
      uri = uri.replace('/?', `/${dbName}?`);
    } else if (!uri.includes(`/${dbName}`) && uri.includes('/?')) {
      uri = uri.replace('/?', `/${dbName}?`);
    }

    const conn = await mongoose.connect(uri, {
      dbName: dbName
    });

    console.log(`[MongoDB Connected] Host: ${conn.connection.host} | DB: ${conn.connection.name}`);
    return conn;
  } catch (error) {
    console.error(`[MongoDB Connection Error] ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
