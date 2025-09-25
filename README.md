# export-wp-site
# WP Backup API Plugin - README

## Overview

This plugin creates a backup of your WordPress site including the database, active theme, and uploads directory, then sends the backup file to a specified external API endpoint for remote storage or processing.

It integrates with the All-in-One WP Migration export completion hook to automate sending the generated backup `.wpress` file to your API.

***

## Features

- Programmatically creates a full WordPress site backup (database + theme + uploads)
- Sends the backup archive securely via HTTP POST to any API endpoint
- Hooks into All-in-One WP Migration plugin’s export completion to automate backup transfer
- Easily configurable API endpoint URL and authentication token
- Keeps WordPress and database version info in the backup metadata
- Uses WordPress HTTP API for network communication

***

## Installation

1. Place the plugin folder inside `wp-content/plugins/wp-backup-api`.
2. Activate the plugin from the WordPress admin panel.
3. Make sure All-in-One WP Migration plugin is installed and active.
4. Set your API endpoint URL and authentication token in the plugin code or via settings (not in this sample, can be added).

***

## Usage

- Trigger a backup export in All-in-One WP Migration as usual.
- Upon completion, the plugin hook sends the latest `.wpress` backup from the `wp-content/ai1wm-backups` folder to your configured API with HTTP POST, using the field name `backup_file`.
- Your API should accept this file as multipart/form-data.

***

## API Endpoint Specification

The receiving API must:

- Accept `POST` requests at the specified URL.
- Accept a multipart form-data field named `backup_file` containing the backup archive file.
- Respond with HTTP 200 OK upon successful receipt.

Sample Node.js server receiving this file:

```js
const express = require('express');
const multer = require('multer');
const app = express();
const upload = multer({ dest: 'uploads/' });

app.post('/api/receive-backup', upload.single('backup_file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  console.log('Received backup:', req.file.originalname);
  res.json({ message: 'Backup received successfully' });
});

app.listen(3000, () => console.log('Server running on port 3000'));
```

***

## Testing the API Endpoint with cURL

To manually test your API endpoint locally, use a cURL command like this:

```bash
curl -X POST http://localhost:3000/api/receive-backup \
  -F "backup_file=@/path/to/sample-backup.wpress"
```

Replace `/path/to/sample-backup.wpress` with the path to a real backup file.

***

## Troubleshooting

- Ensure the API URL and authentication credentials are correct in the plugin.
- Make sure the `backup_file` field name matches between the plugin and the API receiver.
- Verify that `wp-content/ai1wm-backups` contains the `.wpress` backup file after export.
- Check server file permissions in the API project to allow uploads.
- Use plugin or server logs to debug network or file handling issues.

***

## License

MIT License

***

This README provides end-to-end documentation for setting up, using, and testing the WordPress plugin backup-to-API feature including sample API server and test commands.

[1](https://wordpress.org/plugins/file-upload-types/)
[2](https://www.voxfor.com/wordpress-rest-api-file-upload-custom-endpoint/)
[3](https://wordpress.com/plugins/browse/file-upload/)
[4](https://deliciousbrains.com/wordpress-plugin-development-template-files/)
[5](https://gist.github.com/ahmadawais/0ccb8a32ea795ffac4adfae84797c19a)
[6](https://woocommerce.com/document/advanced-file-uploader/)
[7](https://www.seedprod.com/best-wordpress-file-upload-plugins/)
[8](https://wordpress.org/plugins/wp-file-manager/)
[9](https://kinsta.com/knowledgebase/wordpress-file-upload/)
[10](https://uploadcare.com/docs/integrations/wordpress/)