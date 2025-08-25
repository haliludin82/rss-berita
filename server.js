import express from 'express';
import cors from 'cors';
import axios from 'axios';
import { parseStringPromise } from 'xml2js';

const app = express();
app.use(cors());

const RSS_URLS = [
  'https://svr1.satukanegeri.com/rss/panelo_xml/all/0/99/8/0',
  'https://svr1.satukanegeri.com/rss/panelo_xml/all/0/99/8/1',
];

app.get('/rss', async (req, res) => {
  try {
    let allItems = [];

    for (const url of RSS_URLS) {
      const response = await axios.get(url);
      const result = await parseStringPromise(response.data);

      const items =
        result.rss.channel[0].item.map((item) => ({
          title: item.title[0],
          description: item.description ? item.description[0] : '',
          image:
            item.enclosure && item.enclosure[0].$.url
              ? item.enclosure[0].$.url
              : 'https://via.placeholder.com/600x400?text=No+Image',
          link: item.link ? item.link[0] : '',
        })) || [];

      allItems = allItems.concat(items);
    }

    res.json(allItems);
  } catch (err) {
    console.error('Error fetch RSS:', err.message);
    res.status(500).json({ error: 'Gagal fetch RSS' });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});
