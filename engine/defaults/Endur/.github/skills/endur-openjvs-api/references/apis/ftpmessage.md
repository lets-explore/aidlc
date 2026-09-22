# FTPMessage

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class FTPMessage extends OIntPtr implements java.lang.AutoCloseable`

OpenLink FTP Class ..This class will enable to Create Message and Upload an OLF File....

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static FTPMessage wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `dispose`

```java
public void dispose()
```

Dispose method, releases underlying C resources

### `close`

```java
public void close()
```

The Default method for cleaning up any resources owned by the object

**Specified by:** close in interface java.lang.AutoCloseable

### `setAppendFileFlag`

```java
public int setAppendFileFlag(int append_flag) throws OException
```

Allows user to either append the contents to an existing file or overwrite it. if Set to True, Appends the content of source file to an existing file(with same name as Remote_file_name) on Remote server. if set to False, it will overwrite the contents of file if a file exists with same name as remote file name MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- append_flag - Append File flag which determines if an existing file will be appended or overwritten.

**Returns:** Returns OLF_RETURN_SUCCEED ON success

**Throws**
- OException - throws OException on failure

**AvsFunction:** OFTPMessage_SetAppendFlag

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.FTPMessage; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { try { String service_name = 'OFTPService_1'; FTPMessage my_msg = FTPMessage.createMessage(); my_msg.setMessageSourceFile("Document/DealDocs/Tran Document 20019.pdf"); my_msg.setMessageRemoteFile( "FTP_Remote/DealDocs/Tran Document 20019.pdf"); my_msg.setServiceID(ServicesBase.serviceGetServiceId(service_name)); my_msg.setAppendFileflag(1); my_msg.upload(); FTPMessage.destroyMessage(my_msg); } catch(Oexception e) { OConsole.oprint("Error:"+e); } } }

### `setMessageRemoteFile`

```java
public int setMessageRemoteFile(java.lang.String remote_file) throws OException
```

This function will let users set the pathname under which the source file will be saved on the remote FTP server. This path name is relative to the root directory on FTP server MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- remote_file - file path on remote FTP site under which the source file will be stored.

**Returns:** returns OLF_RETURN_SUCCEED on success

**Throws**
- OException - throws OException on failure

**AvsFunction:** OFTPMessage_SetRemoteFile

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.FTPMessage; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { try { String service_name = 'OFTPService_1'; FTPMessage my_msg = FTPMessage.createMessage(); my_msg.setMessageSourceFile("Document/DealDocs/Tran Document 20019.pdf"); my_msg.setMessageRemoteFile( "FTP_Remote/DealDocs/Tran Document 20019.pdf"); my_msg.setServiceID(ServicesBase.serviceGetServiceId(service_name)); my_msg.upload(); FTPMessage.destroyMessage(my_msg); } catch(OException e) { OConsole.oprint("Error:"+ e); } } }

### `setMessageSourceFile`

```java
public int setMessageSourceFile(java.lang.String src_file) throws OException
```

This method will let you set the name of the source file which you wish to upload on the Remote FTP Server. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- src_file - OLF System file name which you wish to upload to a remote FTP server.

**Returns:** Returns OLF_RETURN_SUCCEED on success

**Throws**
- OException - throws OException on failure

**AvsFunction:** OFTPMessage_SetSourceFile

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.FTPMessage; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { try{ String service_name = 'OFTPService_1'; FTPMessage my_msg = FTPMessage.createMessage(); my_msg.setMessageSourceFile("Document/DealDocs/Tran Document 20019.pdf"); my_msg.setMessageRemoteFile( "FTP_Remote/DealDocs/Tran Document 20019.pdf"); my_msg.setServiceID(ServicesBase.serviceGetServiceId(service_name)); my_msg.upload(); FTPMessage.destroyMessage(my_msg); } catch(OException e) { OConsole.oprint("Error:"+e); } } }

### `setServiceID`

```java
public int setServiceID(int service_id) throws OException
```

This method sets the service Id corresponding to an OFTP Service in an OFTP message. This the service which will be used to upload the specified file. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- service_id - Id of OFTP Service which will be used to upload a file on a remote server

**Returns:** returns OLF_RETURN_SUCCEED on success

**Throws**
- OException - throws OException on failure

**AvsFunction:** OFTPMessage_SetServiceID

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.OException; import com.olf.openjvs.FTPMessage; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; public class OFTP_testUpload implements IScript { public void execute(IContainerContext context) throws OException { try{ FTPMessage my_msg = FTPMessage.createMessage(); String service_name = "OFTPService_1"; my_msg.setMessageSourceFile("Documents\\Settlements Desktop\\SD Doc 21024-2 (pdf)"); my_msg.setMessageRemoteFile( "FTP_Remote\\SD Doc B.pdf"); my_msg.setServiceID(ServicesBase.serviceGetServiceId(service_name)); my_msg.setAppendFileFlag(0); my_msg.upload(); FTPMessage.destroyMessage(my_msg); } catch(OException e) { OConsole.oprint("Error:"+e); } } }

### `upload`

```java
public int upload() throws OException
```

Uploads the source file using the parameters specified in OFTP_Message to the remote FTP site. MINIMUM_SYSTEM_VERSION: V11

**Returns:** returns OLF_RETURN_SUCCEED on success.

**Throws**
- OException - throws OException on failure

**AvsFunction:** OFTPMessage_Upload

**Example:** import com.olf.openjvs.OException; import com.olf.openjvs.FTPMessage; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { { @Override public void execute(IContainerContext context) throws OException { try{ int service_id = ServicesBase.serviceGetServiceId('OFTPService_1'); String src_file = "Document/DealDocs/Tran Document 20019.pdf"); String remote_file_path = "FTP_Remote/DealDocs/Tran Document 20019.pdf"); FTPMessage ftp_msg = FTPMessage.createMessage(); ftp_msg.setServiceId(service_id); ftp_msg.setSourceFile(src_file); ftp_msg.setRemoteFile(remote_file_path); ftp_msg.setAppendFileFlag(0); FTPMessage.upload(ftp_msg); FTPMessage.destroyMessage(ftp_msg); } catch(OException e) { OConsole.oprint("Error:",e); } } }

### `upload`

```java
public int upload(java.lang.String source_file_name) throws OException
```

Uploads the source file using the parameters specified in OFTP_Message to the remote FTP site. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- source_file_name - Name/Path of the file in OLF directory to be uploaded on the Remote FTP server.

**Returns:** returns OLF_RETURN_SUCCEED on success.

**Throws**
- OException - throws OException on failure

**AvsFunction:** OFTPMessage_Upload

**Example:** import com.olf.openjvs.OException; import com.olf.openjvs.FTPMessage; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { { @Override public void execute(IContainerContext context) throws OException { try{ int service_id = ServicesBase.serviceGetServiceId('OFTPService_1'); String src_file = "Document/DealDocs/Tran Document 20019.pdf"); String remote_file_path = "FTP_Remote/DealDocs/Tran Document 20019.pdf"); FTPMessage ftp_msg = FTPMessage.createMessage(); ftp_msg.setServiceId(service_id); ftp_msg.setSourceFile(src_file); ftp_msg.setRemoteFile(remote_file_path); ftp_msg.setAppendFileFlag(0); FTPMessage.upload(ftp_msg); FTPMessage.destroyMessage(ftp_msg); } catch(OException e) { OConsole.oprint("Error:",e); } } }

### `upload`

```java
public int upload(java.lang.String source_file_name, java.lang.String remote_file_path) throws OException
```

Uploads the source file using the parameters specified in OFTP_Message to the remote FTP site. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- source_file_name - Name/Path of the file in OLF directory to be uploaded on the Remote FTP server.
- remote_file_path - Name/Path of the file on the Remote FTP server under which the file will be stored.

**Returns:** returns OLF_RETURN_SUCCEED on success.

**Throws**
- OException - throws OException on failure

**AvsFunction:** OFTPMessage_Upload

**Example:** import com.olf.openjvs.OException; import com.olf.openjvs.FTPMessage; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { { @Override public void execute(IContainerContext context) throws OException { try{ int service_id = ServicesBase.serviceGetServiceId('OFTPService_1'); String src_file = "Document/DealDocs/Tran Document 20019.pdf"); String remote_file_path = "FTP_Remote/DealDocs/Tran Document 20019.pdf"); FTPMessage ftp_msg = FTPMessage.createMessage(); ftp_msg.setServiceId(service_id); ftp_msg.setSourceFile(src_file); ftp_msg.setRemoteFile(remote_file_path); ftp_msg.setAppendFileFlag(0); FTPMessage.upload(ftp_msg); FTPMessage.destroyMessage(ftp_msg); } catch(OException e) { OConsole.oprint("Error:",e); } } }

### `upload`

```java
public int upload(java.lang.String source_file_name, java.lang.String remote_file_path, int append_to_file) throws OException
```

Uploads the source file using the parameters specified in OFTP_Message to the remote FTP site. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- source_file_name - Name/Path of the file in OLF directory to be uploaded on the Remote FTP server.
- remote_file_path - Name/Path of the file on the Remote FTP server under which the file will be stored.
- append_to_file - if set to >0, appends source file contents to an existing file on remote server. If set to <=0, overwrites an existing file on remote server if any.

**Returns:** returns OLF_RETURN_SUCCEED on success.

**Throws**
- OException - throws OException on failure

**AvsFunction:** OFTPMessage_Upload

**Example:** import com.olf.openjvs.OException; import com.olf.openjvs.FTPMessage; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { { @Override public void execute(IContainerContext context) throws OException { try{ int service_id = ServicesBase.serviceGetServiceId('OFTPService_1'); String src_file = "Document/DealDocs/Tran Document 20019.pdf"); String remote_file_path = "FTP_Remote/DealDocs/Tran Document 20019.pdf"); FTPMessage ftp_msg = FTPMessage.createMessage(); ftp_msg.setServiceId(service_id); ftp_msg.setSourceFile(src_file); ftp_msg.setRemoteFile(remote_file_path); ftp_msg.setAppendFileFlag(0); FTPMessage.upload(ftp_msg); FTPMessage.destroyMessage(ftp_msg); } catch(OException e) { OConsole.oprint("Error:",e); } } }

### `createMessage`

```java
public static FTPMessage createMessage() throws OException
```

This function lets you create an FTPMessage. MINIMUM_SYSTEM_VERSION: V11

**Returns:** Returns object of Type FTPMessage on success and NULL on failure.

**Throws**
- OException

**AvsFunction:** OFTPMessage_Create

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.FTPMessage; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainer context) { FTPMessage my_msg = FTPMessage.createMessage(); if(my_msg) FTPMessage.destroyMessage(my_msg); } }

### `destroyMessage`

```java
public static void destroyMessage( FTPMessage ftp_msg)
```

Destroys OFTPMessage object specified in the params... MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- ftp_msg - FTPMessage that holds all information to upload a file on the remote server.

**AvsFunction:** OFTPMessage_Destroy

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.FTPMessage; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainer context) { FTPMessage my_msg = FTPMessage.createMessage(); FTPMessage.destroyMessage(my_msg); } }

### `uploadUsingService`

```java
public static int uploadUsingService(java.lang.String service_name, java.lang.String source_file_name, java.lang.String remote_file_path, int append_file) throws OException
```

Upload file using OFTP service specified by OFTP service Name . The source file is OLF directory file. Remote File is the file path under which we wish to store the source file on remote FTP site. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- service_name - OFTP Service Name which will upload file on the remote FTP site (All settings required to connect to the remote FTP server must be configured on this OFTP service)
- source_file_name - Name/Path of the file in OLF directory to be uploaded on the Remote FTP server.
- remote_file_path - Name/Path of the file on the Remote FTP server under which the file will be stored.
- append_file - if set to >0, appends source file contents to an existing file on remote server. If set to <=0, overwrites an existing file on remote server if any.

**Returns:** returns OLF_RETURN_SUCCEED on success.

**Throws**
- OException - throws OException on failure

**AvsFunction:** OFTPMessage_UploadUsingService

**Example:** import com.olf.openjvs.OException; import com.olf.openjvs.FTPMessage; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { { @Override public void execute(IContainerContext context) throws OException { try{ String service_name = 'OFTPService_1'; String src_file = "Document/DealDocs/Tran Document 20019.pdf"); String remote_file_path = "FTP_Remote/DealDocs/Tran Document 20019.pdf"); FTPMessage.uploadUsingService(service_name, src_file, remote_file_path, 0); } catch(OException e) { OConsole.oprint("Error:"+e); } } }

### `uploadUsingServiceId`

```java
public static int uploadUsingServiceId(int service_id, java.lang.String source_file_name, java.lang.String remote_file_path, int append_file) throws OException
```

Uploads the source file under remote file name using the OFTP service specified by the service_id parameter. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- service_id - Service Id of the OFTP Service which will upload the source file on the remote FTP site.
- source_file_name - Name/location of the source file in OLF directory.
- remote_file_path - Destination Path of the file on remote FTP site.
- append_file - if set to >0, appends source file contents to an existing file on remote server. If set to <=0, overwrites an existing file on remote server if any.

**Returns:** returns OLF_RETURN_SUCCEED on success.

**Throws**
- OException - throws OException on failure

**AvsFunction:** OFTPMessage_UploadUsingServiceId

**Example:** import com.olf.openjvs.OException; import com.olf.openjvs.FTPMessage; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { { @Override public void execute(IContainerContext context) throws OException { try{ int service_id = ServicesBase.serviceGetServiceId('OFTPService_1'); String src_file = "Document/DealDocs/Tran Document 20019.pdf"); String remote_file_path = "FTP_Remote/DealDocs/Tran Document 20019.pdf"); FTPMessage.uploadUsingServiceId(service_id, src_file, remote_file_path, 0); } catch(OException e) { OConsole.oprint("Error:"+e); } } }

## Source examples

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.FTPMessage; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { try { String service_name = 'OFTPService_1'; FTPMessage my_msg = FTPMessage.createMessage(); my_msg.setMessageSourceFile("Document/DealDocs/Tran Document 20019.pdf"); my_msg.setMessageRemoteFile( "FTP_Remote/DealDocs/Tran Document 20019.pdf"); my_msg.setServiceID(ServicesBase.serviceGetServiceId(service_name)); my_msg.setAppendFileflag(1); my_msg.upload(); FTPMessage.destroyMessage(my_msg); } catch(Oexception e) { OConsole.oprint("Error:"+e); } } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.FTPMessage; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { try { String service_name = 'OFTPService_1'; FTPMessage my_msg = FTPMessage.createMessage(); my_msg.setMessageSourceFile("Document/DealDocs/Tran Document 20019.pdf"); my_msg.setMessageRemoteFile( "FTP_Remote/DealDocs/Tran Document 20019.pdf"); my_msg.setServiceID(ServicesBase.serviceGetServiceId(service_name)); my_msg.upload(); FTPMessage.destroyMessage(my_msg); } catch(OException e) { OConsole.oprint("Error:"+ e); } } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.FTPMessage; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { try{ String service_name = 'OFTPService_1'; FTPMessage my_msg = FTPMessage.createMessage(); my_msg.setMessageSourceFile("Document/DealDocs/Tran Document 20019.pdf"); my_msg.setMessageRemoteFile( "FTP_Remote/DealDocs/Tran Document 20019.pdf"); my_msg.setServiceID(ServicesBase.serviceGetServiceId(service_name)); my_msg.upload(); FTPMessage.destroyMessage(my_msg); } catch(OException e) { OConsole.oprint("Error:"+e); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.OException; import com.olf.openjvs.FTPMessage; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; public class OFTP_testUpload implements IScript { public void execute(IContainerContext context) throws OException { try{ FTPMessage my_msg = FTPMessage.createMessage(); String service_name = "OFTPService_1"; my_msg.setMessageSourceFile("Documents\\Settlements Desktop\\SD Doc 21024-2 (pdf)"); my_msg.setMessageRemoteFile( "FTP_Remote\\SD Doc B.pdf"); my_msg.setServiceID(ServicesBase.serviceGetServiceId(service_name)); my_msg.setAppendFileFlag(0); my_msg.upload(); FTPMessage.destroyMessage(my_msg); } catch(OException e) { OConsole.oprint("Error:"+e); } } }
```

```java
import com.olf.openjvs.OException; import com.olf.openjvs.FTPMessage; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { { @Override public void execute(IContainerContext context) throws OException { try{ int service_id = ServicesBase.serviceGetServiceId('OFTPService_1'); String src_file = "Document/DealDocs/Tran Document 20019.pdf"); String remote_file_path = "FTP_Remote/DealDocs/Tran Document 20019.pdf"); FTPMessage ftp_msg = FTPMessage.createMessage(); ftp_msg.setServiceId(service_id); ftp_msg.setSourceFile(src_file); ftp_msg.setRemoteFile(remote_file_path); ftp_msg.setAppendFileFlag(0); FTPMessage.upload(ftp_msg); FTPMessage.destroyMessage(ftp_msg); } catch(OException e) { OConsole.oprint("Error:",e); } } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.FTPMessage; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainer context) { FTPMessage my_msg = FTPMessage.createMessage(); if(my_msg) FTPMessage.destroyMessage(my_msg); } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.FTPMessage; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainer context) { FTPMessage my_msg = FTPMessage.createMessage(); FTPMessage.destroyMessage(my_msg); } }
```

```java
import com.olf.openjvs.OException; import com.olf.openjvs.FTPMessage; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { { @Override public void execute(IContainerContext context) throws OException { try{ String service_name = 'OFTPService_1'; String src_file = "Document/DealDocs/Tran Document 20019.pdf"); String remote_file_path = "FTP_Remote/DealDocs/Tran Document 20019.pdf"); FTPMessage.uploadUsingService(service_name, src_file, remote_file_path, 0); } catch(OException e) { OConsole.oprint("Error:"+e); } } }
```

```java
import com.olf.openjvs.OException; import com.olf.openjvs.FTPMessage; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { { @Override public void execute(IContainerContext context) throws OException { try{ int service_id = ServicesBase.serviceGetServiceId('OFTPService_1'); String src_file = "Document/DealDocs/Tran Document 20019.pdf"); String remote_file_path = "FTP_Remote/DealDocs/Tran Document 20019.pdf"); FTPMessage.uploadUsingServiceId(service_id, src_file, remote_file_path, 0); } catch(OException e) { OConsole.oprint("Error:"+e); } } }
```

## Provenance

Embedded pages: `FTPMessage.html`, `FTPMessage_1.html`
