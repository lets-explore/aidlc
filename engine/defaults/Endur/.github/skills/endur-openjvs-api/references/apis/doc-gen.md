# DocGen

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class DocGen extends java.lang.Object`

Document Generation/Management Functions

## Constructors

### `DocGen`

```java
public DocGen()
```

No description documented.

## Methods

### `saveDocInfo`

```java
public static int saveDocInfo(int file_id, java.lang.String file_name, int template_id, int doc_category, int doc_type, int doc_sub_type, int output_type, int doc_status, java.lang.String xml_data, java.lang.String mapping_data, Table src_data, int src_col) throws OException
```

SECURITY: Security Privilege 70404 - DOCGEN_ACCESS_META_DATA

**Parameters**
- file_id -
- file_name -
- template_id -
- doc_category -
- doc_type -
- doc_sub_type -
- output_type -
- doc_status -
- xml_data -
- mapping_data -
- src_data -
- src_col -

**Throws**
- OException - Throws OExcpetion if the user does not have the required security permission.

**AvsFunction:** DOCGEN_SaveDocInfo

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public static final String file_name = "C:\\Nomination_Document_03162010_2.olx"; public static final int file_id = 23031; public void execute(IContainerContext context) throws OException { int doc_category, doc_type, output_type, doc_status, src_col, retval; String xml_data, mapping_data; Table src_data; src_data = Table.tableNew(); DocGen.openDocument(file_name); doc_category = 0; doc_type = 0; output_type = 0; doc_status = 0; src_col = 0; xml_data = ""; mapping_data = ""; try { retval = DocGen.saveDocInfo(file_id, file_name, 0, doc_category, doc_type, 0, output_type, doc_status, xml_data, mapping_data, src_data, src_col); } catch (OException oEx) { // do nothing } src_data.destroy(); } }

### `saveDocInfo`

```java
public static int saveDocInfo(int file_id, java.lang.String file_name, int template_id, int doc_category, int doc_type, int doc_sub_type, int output_type, int doc_status, java.lang.String xml_data, java.lang.String mapping_data, Table src_data, int src_col, java.lang.String recipient) throws OException
```

Saves information that describes a document and its contents. MINIMUM_SYSTEM_VERSION: V91R2 SECURITY: Security Privilege 70404 - DOCGEN_ACCESS_META_DATA

**Parameters**
- file_id - Document File ID
- file_name - Document File Name
- template_id - Template used to generate the document (blank if the document is a template)
- doc_category - The document category (id)
- doc_type - The document type (id)
- doc_sub_type - The document sub type (0 for template, 1 for document)
- output_type - Output type of document
- doc_status - Document Status
- xml_data - XML Data used in the document
- mapping_data - Mapping XML used in the document
- src_data - Table containing id's for source data in the document
- src_col - Source column of the data id's in the src_data table
- recipient - Optional Argument. Specifies the list of recipients a document was delivered to.

**Returns:** OLF_RETURN_APP_FAILURE on failure OLF_RETURN_SUCCEED on success

**Throws**
- OException - Throws OExcpetion if the user does not have the required security permission.

**AvsFunction:** DOCGEN_SaveDocInfo

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public static final String file_name = "C:\\Nomination_Document_03162010_2.olx"; public static final int file_id = 23031; public void execute(IContainerContext context) throws OException { int doc_category, doc_type, output_type, doc_status, src_col, retval; String xml_data, mapping_data, recipient; Table src_data; src_data = Table.tableNew(); DocGen.openDocument(file_name); doc_category = 0; doc_type = 0; output_type = 0; doc_status = 0; src_col = 0; xml_data = ""; mapping_data = ""; recipient = ""; try { retval = DocGen.saveDocInfo(file_id, file_name, 0, doc_category, doc_type, 0, output_type, doc_status, xml_data, mapping_data, src_data, src_col, recipient); } catch (OException oEx) { // do nothing } src_data.destroy(); } }

### `deleteFileDetails`

```java
public static int deleteFileDetails(int file_id) throws OException
```

Delete the associated file details (the list of unique ids used to generate a document) for a given file id. PREREQUISITES: This function is intended to be used in conjunction with the Document Management System and serves no purpose unless being used with that product. The file specified must exist in the system. ASSOCIATED_GUI_PROCESS: None Associataed MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: Security Privilege 70404 - DOCGEN_ACCESS_META_DATA SPECIFIC_CONTEXT: This function is intended to be used in conjunction with the Document Management System.

**Parameters**
- file_id - The dir node file id of the document for which associated details are to be deleted.

**Returns:** OLF_RETURN_APP_FAILURE on failure OLF_RETURN_SUCCEED on success

**Throws**
- OException - Throws OException if the user does not have the rerquired security permission.

**AvsFunction:** DOCGEN_DeleteFileDetails

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public static final String file_name = "C:\\Nomination_Document_03162010_2.olx"; public static final int file_id = 23031; public void execute(IContainerContext context) throws OException { int data_id; DocGen.openDocument(file_name); try { DocGen.deleteFileDetails(file_id); } catch (OException oEx) { // do nothing } } }

### `deleteFileDetail`

```java
public static int deleteFileDetail(int file_id, int data_id) throws OException
```

This method is intended to be used with the Document Management System. The method will delete one line of associated file detail specified by the user. PREREQUISITES: A valid dir node id should be passed in. ASSOCIATED_GUI_PROCESS: No associated GUI Processes. MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: Security Privilege 70404 - DOCGEN_ACCESS_META_DATA SPECIFIC_CONTEXT: This method is only to be used when working specifically with the Document Management System.

**Parameters**
- file_id - The dir node id of the file.
- data_id - The data id to be deleted for the specified dir node id.

**Returns:** OLF_RETURN_APP_FAILURE on failure OLF_RETURN_SUCCEED on success

**Throws**
- OException - Throws OException if the user does not have the rerquired security permission.

**AvsFunction:** DOCGEN_DeleteFileDetail

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public static final String file_name = "C:\\Nomination_Document_03162010_2.olx"; public static final int file_id = 23031; public void execute(IContainerContext context) throws OException { int data_id; DocGen.openDocument(file_name); data_id = 312; //data to be deleted try { DocGen.deleteFileDetail(file_id, data_id); } catch (OException oEx) { // do nothing } } }

### `openDocument`

```java
public static int openDocument(int file_id) throws OException
```

This method will open the DMS document given a dirnode id in the DMS Document Editor. The file_id must represent a valid DMS document - i.e. .olx file. MINIMUM_SYSTEM_VERSION: V10 SECURITY: Security Privilege 70401 - DOCGEN_OPEN_DOCUMENT_EDITOR SPECIFIC_CONTEXT: This method can be called from any context.

**Parameters**
- file_id - The dirnode id for the DMS document to open.

**Returns:** 1 on success, 0 on failure.

**Throws**
- OException - Throws OException if the file_id passed is invalid, or if it does not map to a valid DMS document. An OException is thrown if the user does not have the required security permission.

**AvsFunction:** DOCGEN_OpenDocumentByFileId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ra_DocumentOpenerererer implements IScript { public static final String file_name = "C:\\Nomination_Document_03162010_2.olx"; public static final int file_id = 23031; @Override public void execute(IContainerContext context) throws OException { int retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); try { OConsole.oprint("Example opening two instances of the Document Editor"); OConsole.oprint("Opening first document by file name: " + file_name + "/n"); retval = DocGen.openDocument(file_name); OConsole.oprint("Successful: " + (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()? "Yes" : "No")); OConsole.oprint("Opening first document by file id: " + file_id + "/n"); retval = DocGen.openDocument(file_id); OConsole.oprint("Successful:" + (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()? "Yes" : "No")); OConsole.oprint("Finished opening documents"); } catch (OException oEx) { OConsole.oprint("An exception was thrown while trying to open documents! " + oEx.getMessage()); } } }

### `openDocument`

```java
public static int openDocument(java.lang.String document_name) throws OException
```

This method will open a DMS document given a full dirnode or file system path in the DMS Document Editor. The file must be a valid DMS document - i.e. .olx file. MINIMUM_SYSTEM_VERSION: V10 SECURITY: Security Privilege 70401 - DOCGEN_OPEN_DOCUMENT_EDITOR SPECIFIC_CONTEXT: This method can be called from any context.

**Parameters**
- document_name - The full path for the document in dirnode or in the file system.

**Returns:** 1 on success, 0 on failure.

**Throws**
- OException - Throws OException if the file is not a valid DMS document ,or if it does not exist in the file system. An OException is thrown if the user does not have the required security permission.

**AvsFunction:** DOCGEN_OpenDocumentByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ra_DocumentOpenerererer implements IScript { public static final String file_name = "C:\\Nomination_Document_03162010_2.olx"; public static final int file_id = 23031; @Override public void execute(IContainerContext context) throws OException { int retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); try { OConsole.oprint("Example opening two instances of the Document Editor"); OConsole.oprint("Opening first document by file name: " + file_name + "/n"); retval = DocGen.openDocument(file_name); OConsole.oprint("Successful: " + (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()? "Yes" : "No")); OConsole.oprint("Opening first document by file id: " + file_id + "/n"); retval = DocGen.openDocument(file_id); OConsole.oprint("Successful:" + (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()? "Yes" : "No")); OConsole.oprint("Finished opening documents"); } catch (OException oEx) { OConsole.oprint("An exception was thrown while trying to open documents! " + oEx.getMessage()); } } }

### `generateDocument`

```java
public static int generateDocument(java.lang.String template_name, java.lang.String output_filename, java.lang.String xml_data) throws OException
```

This method will generate a DMS document given a template and XML data. The final document generated is also specified. This method requires full paths for both the template and final document. PREREQUISITES: AB_DMS_DOCGEN_APPS must be mapped to the DMS binaries directory in the System Wide Configuration. AB_DMS_TEMP_PATH_FOLDER must also be set to the temp directory for DMS to use. MINIMUM_SYSTEM_VERSION: V11 SECURITY: Security Privilege 70403 - DOCGEN_GENERATE_DOCUMENT

**Parameters**
- template_name - The full dirnode or file system path for the template to use during generation
- output_filename - The full dirnode or file system path for the document to be generated
- xml_data - The actual XML to use during generation of the final document. This XML must be well formed.

**Returns:** Returns DOC_GEN_FAILURE (0) on failure, DOC_GEN_SUCCESS (1) on success.

**Throws**
- OException - Throws OException in the following circumstances: - If the template or document parameters are not valid dirnode or file system paths - If the XML is not well formed. - If the user does not have the required security permission

**AvsFunction:** DOCGEN_GenerateDocument_Basic

**Example:** package com.customer.ra_Test; import java.io.*; import com.olf.openjvs.DocGen; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; public class ra_DocGenFunctionTest implements IScript { @Override public void execute(IContainerContext context) throws OException { int output_type = 0; String xmlData = ""; try { BufferedReader in = new BufferedReader(new FileReader("C:\\Nominations.xml")); String str; while ((str = in.readLine()) != null) { xmlData += str; } in.close(); } catch (IOException e) { } int retval; try { retval = DocGen.generateDocument("/User/Doc_Repository/Categories/Nominations/DocumentTypes/Nominations/Templates/test_7_28.olt", "/User/Doc_Repository/Categories/Nominations/DocumentTypes/Nominations/Documents/test_7_28/testDoc1.olx", xmlData); } catch (OException){ OConsole.oprint("FAIL!"); } OConsole.oprint("Success!!"); } }

### `generateDocument`

```java
public static int generateDocument(java.lang.String template_name, java.lang.String output_filename, java.lang.String xml_data, java.lang.String xml_mapping, int output_type, int keep_document, java.lang.String category, java.lang.String document_type, java.lang.String client_data, java.lang.String copy_path) throws OException
```

This method will generate a DMS document given the full array of arguments that can be used with the DMS Document Generator. Some arguments are optional as indicated in the argument descriptions. PREREQUISITES: AB_DMS_DOCGEN_APPS must be mapped to the DMS binaries directory in the System Wide Configuration. AB_DMS_TEMP_PATH_FOLDER must also be set to the temp directory for DMS to use. MINIMUM_SYSTEM_VERSION: V11 SECURITY: Security Privilege 70403 - DOCGEN_GENERATE_DOCUMENT

**Parameters**
- template_name - The name of the template to use during generation - can be full path or just the name
- output_filename - The name of the document to be generated - can be full path or just the name
- xml_data - The actual XML to use during generation of the final document. This XML must be well formed.
- xml_mapping - (optional) The actual XML to use for clause mapping during generation. If provided, this XML must be well formed.
- output_type - The enumeration value for the file type to convert the document to (PDF, HTML, etc). Use 0 for the normal .olx format.
- keep_document - A flag which says whether to keep the original document. This field is only used if a non- .olx output type is chosen.
- category - (optional) The category which the template and/or document belong to. If not using full paths for the template and document, this field must be provided.
- document_type - (optional) The document type which the template and/or document belong to. If not using full paths for the template and document, this field must be provided.
- client_data - (optional) The actual XML client data to be stored in the final document. If provided, this XML must be well formed.
- copy_path - (optional) The path in the local file system in which to place a copy of the final document.

**Returns:** Returns DOC_GEN_FAILURE (0) on failure, DOC_GEN_SUCCESS (1) on success.

**Throws**
- OException - Throws OException in the following circumstances: - If the AB_DMS_DOCGEN_APPS environment variable is not set - If the AB_DMS_TEMP_PATH_FOLDER environment variable is not set - If no template name is provided - If no document name is provided - If no XML data is provided - If the category is specified but not the document type, or vice versa - If the category and document type are not specified and the full path to the template is not provided - If the category and document type are not specified and the final document is not being exported to another output type and the full path for the final document is not specified - If the user does not have the required security permission

**AvsFunction:** DOCGEN_GenerateDocument_AllArguments

**Example:** package com.customer.ra_Test; import java.io.*; import com.olf.openjvs.DocGen; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; public class ra_DocGenFunctionTest implements IScript { @Override public void execute(IContainerContext context) throws OException { int output_type = 0; String xmlData = ""; String mappingData = ""; String clientData = ""; try { BufferedReader in = new BufferedReader(new FileReader("C:\\Nominations.xml")); String str; while ((str = in.readLine()) != null) { xmlData += str; } in.close(); } catch (IOException e) { } try { BufferedReader in = new BufferedReader(new FileReader("C:\\MappingData.xml")); String str; while ((str = in.readLine()) != null) { mappingData += str; } in.close(); } catch (IOException e) { } try { BufferedReader in = new BufferedReader(new FileReader("C:\\ClientData.xml")); String str; while ((str = in.readLine()) != null) { clientData += str; } in.close(); } catch (IOException e) { } int retval; try { retval = DocGen.generateDocument("/User/Doc_Repository/Categories/Nominations/DocumentTypes/Nominations/Templates/test_7_28.olt", "/User/RA_Test/4.olx", xmlData, mappingData, output_type, 0, "category", "docType", clientData, "C:\\CopyLocation\\"); } catch (OException){ OConsole.oprint("FAIL!"); } OConsole.oprint("Success!!"); } }

### `openDocument`

```java
public static int openDocument(int file_id, int version_num) throws OException
```

This method will open the DMS document given a dirnode id and version number in the DMS Document Editor. The file_id must represent a valid DMS document - i.e. .olx file. The version number must also be valid. MINIMUM_SYSTEM_VERSION: V10 SECURITY: Security Privilege 70401 - DOCGEN_OPEN_DOCUMENT_EDITOR SPECIFIC_CONTEXT: This method can be called from any context.

**Parameters**
- file_id - The dirnode id for the DMS document to open.
- version_num - The version of the file to open. For current version, use zero (0).

**Returns:** 1 on success, 0 on failure.

**Throws**
- OException - Throws OException if the file_id passed is invalid, if it does not map to a valid DMS document, or if the version number is not valid. An OException is thrown if the user does not have the required security permission.

**AvsFunction:** DOCGEN_OpenDocumentByFileIdAndVersion

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ra_DocumentOpenerererer implements IScript { public static final int file_id = 23031; public static final int version_num = 1; @Override public void execute(IContainerContext context) throws OException { int retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); try { OConsole.oprint("Opening document by file id and version number: " + file_id + "/n"); retval = DocGen.openDocument(file_id, version_num); OConsole.oprint("If we got here, we were successful!\n"); } catch (OException oEx) { OConsole.oprint("An exception was thrown while trying to open the document! " + oEx.getMessage()); } } }

### `openDocument`

```java
public static int openDocument(java.lang.String document_name, int version_num) throws OException
```

This method will open a DMS document given a full dirnode or file system path and a version number in the DMS Document Editor. The file must be a valid DMS document - i.e. .olx file. The version number is only valid when opening a file from dirnode. MINIMUM_SYSTEM_VERSION: V10 SECURITY: Security Privilege 70401 - DOCGEN_OPEN_DOCUMENT_EDITOR SPECIFIC_CONTEXT: This method can be called from any context.

**Parameters**
- document_name - The full path for the document in dirnode or in the file system.
- version_num - The version of the file to open. For current version, use zero (0).

**Returns:** 1 on success, 0 on failure.

**Throws**
- OException - Throws OException if the file is not a valid DMS document, if the version number is not valid, if a version number is used with a file system path, or if the file does not exist in the file system. An OException is thrown if the user does not have the required security permission.

**AvsFunction:** DOCGEN_OpenDocumentByNameAndVersion

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ra_DocumentOpenerererer implements IScript { public static final String file_name = "C:\\Nomination_Document_03162010_2.olx"; public static final int version_num = 1; @Override public void execute(IContainerContext context) throws OException { int retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); try { OConsole.oprint("Opening document by file name and version number: " + file_name + "\n"); DocGen.openDocument(file_name, version_num); OConsole.oprint("If we got here, we were successful!\n"); } catch (OException oEx) { OConsole.oprint("An exception was thrown while trying to open the document! " + oEx.getMessage()); } } }

### `getDmsDirectory`

```java
public static java.lang.String getDmsDirectory() throws OException
```

This method returns the default root directory of the DMS executables MINIMUM_SYSTEM_VERSION: V11

**Returns:** The method only returns the string representation of the location of the files

**Throws**
- OException

**AvsFunction:** DOCGEN_GetDmsDirectory

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DMS_LaunchDocumentRepositoryManager implements IScript { public void execute(IContainerContext context) throws OException { String dmsDirectory = DocGen.getDmsDirectory(); SystemUtil.createProcess(dmsDirectory + "\\Olf.DG.DocumentRepositoryManager.exe"); } }

### `convertFileType`

```java
public static int convertFileType(java.lang.String sourceFilePath, int FileType, java.lang.String destinationFilePath) throws OException
```

This method is used to convert the file type of a DMS document using the DMS Document Manager. SourceFilePath is a string of the full path to the source file. FileType is an integer from the enum OLFDOC_OUTPUT_TYPE_ENUM. DestinationFilePath is a string of the full path to where the new file will be created. MINIMUM_SYSTEM_VERSION: V12 SECURITY: At least one of the following security privileges are required: 70401: DOCGEN_OPEN_DOCUMENT_EDITOR 70403: DOCGEN_GENERATE_DOCUMENT SPECIFIC_CONTEXT: This method can be called from any context.

**Parameters**
- sourceFilePath - SourceFilePath is a string of the full path to the source file.
- FileType - FileType is an integer from the enum OLFDOC_OUTPUT_TYPE_ENUM.
- destinationFilePath - DestinationFilePath is a string of the full path to where the new file will be created.

**Returns:** !=OLF_RETURN_SUCCEED

**Throws**
- OException - Throws OException if the path passed is invalid, if it does not map to a valid DMS document An OException is thrown if the user does not have the required security permission. Throws OException if the user tries to convert to an OLX document.

**AvsFunction:** DOCGEN_ConvertFileType

**Example:** package com.customer.testconvertfiletype; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class testConvertFileType implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Attempting to convert file/n"); //Path is the full path to the document you want to convert String sourceFile = "/User/DMS_Repository/Categories/Confirmations/DocumentTypes/Confirm_Swap_TR/Documents/confirmTemplate/confirmDoc.olx"; String destinationFile = "C:\\DMS_Documents\\confirmDoc.pdf"; DocGen.convertFileType(sourceFile, OLFDOC_OUTPUT_TYPE_ENUM.OLFDOC_OUTPUT_TYPE_PDF.toInt(), destinationFile); OConsole.oprint("If we got here, we were successful!\n"); } catch (OException oEx) { OConsole.oprint("An exception was thrown while trying to convert document type!" + oEx.getMessage()); } } }

### `removeWatermark`

```java
public static int removeWatermark(int file_id) throws OException
```

This method is used to remove a watermark from a DMS document using the DMS Document Manager. MINIMUM_SYSTEM_VERSION: V10R2 SECURITY: Security Privilege 70401 - DOCGEN_OPEN_DOCUMENT_EDITOR SPECIFIC_CONTEXT: This method can be called from any context.

**Parameters**
- file_id - The ID of the file as it appears in dir node

**Returns:** Returns 1 on success, 0 on failure.

**Throws**
- OException - Throws OException if the ID passed is invalid, if it does not map to a valid DMS document An OException is thrown if the user does not have the required security permission.

**AvsFunction:** DOCGEN_RemoveWatermarkByFileID

**Example:** package com.customer.testremovewatermark; import com.olf.openjvs.*; public class testRemoveWaterMarkScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Attempting to remove watermark/n"); Table dmsDocumentsTable = Table.tableNew(); DBaseTable.execISql(dmsDocumentsTable, "select * from file_object where lower(file_object_name) LIKE ('%.olx')"); //This will query file_object for any DMS Documents if(dmsDocumentsTable.getNumRows() > 0) { DocGen.removeWatermark(dmsDocumentsTable.getInt("node_id", 1); //If it found a document, it will select the first one and call removeWatermark. OConsole.oprint("If we got here, we were successful!\n"); } else OConsole.oprint("If we got here, the query did not return results!\n"); } catch (OException oEx) { OConsole.oprint("An exception was thrown while trying to remove the watermark! " + oEx.getMessage()); } } }

### `removeWatermark`

```java
public static int removeWatermark(java.lang.String path) throws OException
```

This method is used to remove a watermark from a DMS document using the DMS Document Manager. MINIMUM_SYSTEM_VERSION: V10R2 SECURITY: Security Privilege 70401 - DOCGEN_OPEN_DOCUMENT_EDITOR SPECIFIC_CONTEXT: This method can be called from any context.

**Parameters**
- path - Full path to the document

**Returns:** Returns 1 on success, 0 on failure.

**Throws**
- OException - Throws OException if the path passed is invalid, if it does not map to a valid DMS document An OException is thrown if the user does not have the required security permission.

**AvsFunction:** DOCGEN_RemoveWatermarkByName

**Example:** package com.customer.testremovewatermark; import com.olf.openjvs.*; public class testRemoveWaterMarkScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Attempting to remove watermark/n"); //Path is the full path to the document you want to remove the watermark. String path = "\\User\\DMS_Repository\\Categories\\Confirmations\\DocumentTypes\\Confirm_Swap_TR\\Documents\\watermarkDocument.olx"; DocGen.removeWatermark(path); OConsole.oprint("If we got here, we were successful!\n"); } catch (OException oEx) { OConsole.oprint("An exception was thrown while trying to remove the watermark! " + oEx.getMessage()); } } }

### `generateDocumentAsString`

```java
public static java.lang.String generateDocumentAsString(java.lang.String template_name, java.lang.String xml_data, java.lang.String xml_mapping) throws OException
```

The method uses the DMS document generator to create a DMS document in the form of a string PREREQUISITES: DMS must be installed and the "Document Management" environment variables must be set in System Wide Configuration ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V11 SECURITY: Security Privilege 70403 - DOCGEN_GENERATE_DOCUMENT SPECIFIC_CONTEXT: No

**Parameters**
- template_name - The name of the DMS template
- xml_data - The location of the XML data used to generate. This XML must be well formed.
- xml_mapping - (optional) The mapping XML data. This data must be well formed.

**Returns:** This method will return a string text representation of a DMS document

**Throws**
- OException - OExceptions are thrown when users have not installed DMS, do not have the license or user access to DMS, did not supply all the mendatory arguments, or if there is an error during the generation process

**AvsFunction:** DOCGEN_GenerateDocumentAsString

**Example:** import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.*; public class GenerateDocAsStringTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { String s = DocGen.generateDocumentAsString("/User/DMS_Repository/Categories/Confirmations/DocumentTypes/Confirm_Swap_TR/Templates/NewTemplate.olt", "C:\\Temp\\myxmldata.xml", ""); OConsole.oprint(s); } }

### `readAndValidateDmsImportData`

```java
public static int readAndValidateDmsImportData( Table return_table, java.lang.String xml_data) throws OException
```

This method is used to take a well-formed XML string created using the DMS Map Configuration Manager. This xml will be parsed, validated, and populated into the return table parameter. This method is meant to be used in conjunction with DocGen.saveDmsImportData PREREQUISITES: DMS v2.0 or higher must be installed ASSOCIATED_GUI_PROCESS: This process is also available via the DMS Map Configuration Manager MINIMUM_SYSTEM_VERSION: V100R2 SECURITY: Security Privileges are required as follows: 70406: DOCGEN_OPEN_MAP_CONFIGURATION_MANAGER 70407: DOCGEN_WRITE_MAP_CONFIGURATION_MANAGER Additionally, DMS must be licensed SPECIFIC_CONTEXT: No

**Parameters**
- return_table - A table that will store the import data after the method is finished
- xml_data - XML string containing the DMS mapping information

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success and OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure

**Throws**
- OException - Exceptions are thrown as follows: - Return table parameter is not initialized - XML string parameter is empty - DMS is not initialized - User does not have the proper security privileges

**AvsFunction:** DOCGEN_ReadAndValidateDmsImportData

**Example:** package com.customer.DMS; import java.io.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DMS_ImportDmsMapData implements IScript { public void execute(IContainerContext context) throws OException { Table importData; String xmlData; String xmlFileName = "C:/temp/myfile.xml"; try { BufferedReader in = new BufferedReader(new FileReader(xmlFileName)); String str; while ((str = in.readLine()) != null) { xmlData += str; } in.close(); } catch (IOException e) { } importData = Table.tableNew("import_table"); DocGen.readAndValidateDmsImportData(importData, xmlData); DocGen.saveDmsImportData(importData); } }

### `saveDmsImportData`

```java
public static int saveDmsImportData( Table import_table) throws OException
```

Save Mapping XML data from a memory table to the database using DMS. This method is meant to be used in conjunction with DocGen.readAndValidateDmsImportData PREREQUISITES: DMS v2.0 or higher must be installed, The import_table *should* be created using the function DocGen.readAndValidateDmsImportData function ASSOCIATED_GUI_PROCESS: This process is also available via the DMS Map Configuration Manager MINIMUM_SYSTEM_VERSION: V100R2 SECURITY: Security Privileges are required as follows: 70406: DOCGEN_OPEN_MAP_CONFIGURATION_MANAGER 70407: DOCGEN_WRITE_MAP_CONFIGURATION_MANAGER Additionally, DMS must be licensed SPECIFIC_CONTEXT: No

**Parameters**
- import_table - A table holding the xml data that will be imported into the database

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success and OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure

**Throws**
- OException - Exceptions are thrown as follows: - Import_table parameter is not initialized - DMS is not initialized - User does not have the proper security privileges

**AvsFunction:** DOCGEN_SaveDmsImportData

**Example:** package com.customer.DMS; import java.io.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DMS_ImportDmsMapData implements IScript { public void execute(IContainerContext context) throws OException { Table importData; String xmlData; String xmlFileName = "C:/temp/myfile.xml"; try { BufferedReader in = new BufferedReader(new FileReader(xmlFileName)); String str; while ((str = in.readLine()) != null) { xmlData += str; } in.close(); } catch (IOException e) { } importData = Table.tableNew("import_table"); DocGen.readAndValidateDmsImportData(importData, xmlData); DocGen.saveDmsImportData(importData); } }

### `exportDmsMapData`

```java
public static int exportDmsMapData(java.lang.String path) throws OException
```

This method is used to export DMS Mapping Definitions and Data PREREQUISITES: No ASSOCIATED_GUI_PROCESS: This process is also available via the DMS Map Configuration Manager MINIMUM_SYSTEM_VERSION: V100R2 SECURITY: Security Privileges are required as follows: 70406: DOCGEN_OPEN_MAP_CONFIGURATION_MANAGER 70407: DOCGEN_WRITE_MAP_CONFIGURATION_MANAGER Additionally, DMS must be licensed SPECIFIC_CONTEXT: No

**Parameters**
- path - The path to save the exported data

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success and OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure

**Throws**
- OException - Exceptions are thrown as follows: - Path parameter is not valid - DMS is not initialized - User does not have the proper security privileges

**AvsFunction:** DOCGEN_ExportDmsMapData

**Example:** package com.customer.DMS; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DMS_ExportDmsMapData implements IScript { public void execute(IContainerContext context) throws OException { String path = "C:/temp/myfile.xml"; DocGen.exportDmsMapData(path); } }

### `isLicensed`

```java
public static int isLicensed() throws OException
```

The method lets the user know whether DMS is licensed. MINIMUM_SYSTEM_VERSION: V11

**Returns:** If licensed then OLF_RETURN_SUCCEED else OLF_RETURN_APP_FAILURE

**Throws**
- OException

**AvsFunction:** DOCGEN_IsLicensed

**Example:** package com.customer.testconvertfiletype; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class testConvertFileType implements IScript { public void execute(IContainerContext context) throws OException { int retval = DocGen.isLicensed(); Oconsole.oprint("DocGen.isLicensed returned: " + retval + "\n"); } }

### `signDocument`

```java
public static int signDocument(java.lang.String filePath, java.lang.String signaturePlaceHolder, java.lang.String signatureUserName) throws OException
```

The Document Management System (DMS) supports signatures on documents. This method will place a signature on a specified DMS document given a place holder name that exists in the document and username that exists in the database. ASSOCIATED_GUI_PROCESS: DMS Document Editor - Signatures Content Control MINIMUM_SYSTEM_VERSION: V11 SECURITY: No Endur security is required to sign a document. In DMS, the user will need permission to sign for the specified user. This can be configured from the Signature Administration Screen in DMS.

**Parameters**
- filePath - The path to the document to be signed.
- signaturePlaceHolder - The name of the signature place holder in the document to be signed.
- signatureUserName - The username of the Endur user whose signature will be inserted into the document.

**Returns:** OLF_RETURN_SUCCEED on success and OLF_RETURN_APP_FAILURE on failure

**Throws**
- OException - Exceptions will occur under the following circumstances: ? DMS is not installed correctly ? DMS is not licensed ? The path to the document to be signed is invalid ? The signature placeholder does not exist in the document ? The signature username does not exist in the database

**AvsFunction:** DOCGEN_SignDocument

**Example:** package standard.report; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.*; public class SignatureTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { String filePath = "C:/mytestdoc.olx"; String signaturePlaceHolder = "mySignature"; String signatureUsername = "administrator"; DocGen.signDocument(filePath, signaturePlaceHolder, signatureUsername); } }

### `openDocument`

```java
public static int openDocument(java.lang.String document_name, int version_num, int read_only) throws OException
```

This method will open a DMS document given a full dirnode or file system path and a version number in the DMS Document Editor. The file must be a valid DMS document - i.e. .olx file. The version number is only valid when opening a file from dirnode. MINIMUM_SYSTEM_VERSION: V11 SECURITY: Security Privilege 70401 - DOCGEN_OPEN_DOCUMENT_EDITOR SPECIFIC_CONTEXT: This method can be called from any context.

**Parameters**
- document_name - The full path for the document in dirnode or in the file system.
- version_num - The version number of the document.
- read_only - A flag that will open the document as read-only when set to a non-zero value.

**Returns:** 1 on success, 0 on failure.

**Throws**
- OException - Throws OException if the file is not a valid DMS document ,or if it does not exist in the file system. An OException is thrown if the user does not have the required security permission.

**AvsFunction:** DOCGEN_OpenDocument

**Example:** public class ra_DocumentOpenerererer implements IScript { public static final String file_name = "C:\\Nomination_Document_03162010_2.olx"; public static final int file_id = 23031; public static final int version_num = 1; @Override public void execute(IContainerContext context) throws OException { int retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); try { OConsole.oprint("Example opening two instances of the Document Editor"); OConsole.oprint("Opening first document by file name and version number: " + file_name + "/n"); retval = DocGen.openDocument(file_name, version_num, 1); OConsole.oprint("Successful: " + (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()? "Yes" : "No")); OConsole.oprint("Opening first document by file id and version number: " + file_id + "/n"); retval = DocGen.openDocument(file_id, version_num, 1); OConsole.oprint("Successful:" + (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()? "Yes" : "No")); OConsole.oprint("Finished opening documents"); } catch (OException oEx) { OConsole.oprint("An exception was thrown while trying to open documents! " + oEx.getMessage()); } } }

### `openDocument`

```java
public static int openDocument(int file_id, int version_num, int read_only) throws OException
```

This method will open the DMS document given a dirnode id and version number in the DMS Document Editor. The file_id must represent a valid DMS document - i.e. .olx file. The version number must also be valid. MINIMUM_SYSTEM_VERSION: V11 SECURITY: Security Privilege 70401 - DOCGEN_OPEN_DOCUMENT_EDITOR SPECIFIC_CONTEXT: This method can be called from any context.

**Parameters**
- file_id - The dirnode id for the DMS document to open.
- version_num - The version of the file to open. For current version, use zero (0)
- read_only - A flag that will open the document as read-only when set to a non-zero value.

**Returns:** 1 on success, 0 on failure.

**Throws**
- OException - Throws OException if the file_id passed is invalid, if it does not map to a valid DMS document, or if the version number is not valid. An OException is thrown if the user does not have the required security permission.

**AvsFunction:** DOCGEN_OpenDocumentByFileIdVersionReadOnly

**Example:** public class ra_DocumentOpenerererer implements IScript { public static final String file_name = "C:\\Nomination_Document_03162010_2.olx"; public static final int file_id = 23031; public static final int version_num = 1; @Override public void execute(IContainerContext context) throws OException { int retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); try { OConsole.oprint("Example opening two instances of the Document Editor"); OConsole.oprint("Opening first document as read-only by file name and version number: " + file_name + "/n"); retval = DocGen.openDocument(file_name, version_num, 1); OConsole.oprint("Successful: " + (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()? "Yes" : "No")); OConsole.oprint("Opening first document as editable by file id and version number: " + file_id + "/n"); retval = DocGen.openDocument(file_id, version_num, 1); OConsole.oprint("Successful:" + (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()? "Yes" : "No")); OConsole.oprint("Finished opening documents"); } catch (OException oEx) { OConsole.oprint("An exception was thrown while trying to open documents! " + oEx.getMessage()); } } }

### `extractErrorLog`

```java
public static java.lang.String extractErrorLog(java.lang.String filePath) throws OException
```

This method will extract an error log from a DMS document. This error log can be used to diagnose errors that may have occured during generation. ASSOCIATED_GUI_PROCESS: DMS Document Editor MINIMUM_SYSTEM_VERSION: V11 SECURITY: Security Privilege 70403 - DOCGEN_GENERATE_DOCUMENT

**Parameters**
- filePath - Path to the DMS document containing the error log.

**Returns:** On success this method will return a string containing the error log.

**Throws**
- OException - An exception can occur under the following conditions: ? The DMS document does not exist ? The filepath argument is invalid ? DMS is not licensed ? User does not have required permission ? Error log does not exist for the specified document

**AvsFunction:** DOCGEN_ExtractErrorLog

**Example:** package com.customer.DMS.DocumentGeneratorScripts; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DocGen; public class ExtractErrorLog implements IScript { @Override public void execute(IContainerContext context) throws OException { String filePath; filePath = "C:\\doc1.olx"; OConsole.oprint(DocGen.extractErrorLog(filePath)); } }

### `printDocument`

```java
public static int printDocument(java.lang.String filePath, java.lang.String printerName) throws OException
```

This method allows the user to print a DMS document PREREQUISITES: DMS must be properly installed MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- filePath - The path of the file that will be printed
- printerName - The name of the printer used to print the specified document

**Returns:** On success, this method returns OLF_RETURN_SUCCEED. On failure, it returns OLF_RETURN_APP_FAILURE

**Throws**
- OException - OExceptions are thrown under the following conditions: - DMS is not licensed - A valid file path is not provided - The file specified in the file path does not exist

**AvsFunction:** DOCGEN_PrintDocument

**Example:** package com.customer.DMS; import com.olf.openjvs.DocGen; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; public class DMS_SD_PrintDocument implements IScript { public void execute(IContainerContext context) throws OException { String documentFileSystemPath = "C:\\Documents\\TestDocument.doc"; String printerName = "4th - West B (local)"; DocGen.printDocument(documentFileSystemPath, printerName); String documentDatabasePath = "/User/DMS_Repository/Categories/Confirms/DocumentTypes/Confirm_Swap/Documents/"; String documentName = "Confirm_12345.doc"; DocGen.printDocument(documentDatabasePath + documentName, printerName); } }

### `printDocument`

```java
public static int printDocument(java.lang.String filePath) throws OException
```

This method allows the user to print a DMS document. This method will use the default printer when none is specified PREREQUISITES: DMS must be installed properly MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- filePath - The path of the file that will be printed

**Returns:** On success, this method returns OLF_RETURN_SUCCEED. On failure, it returns OLF_RETURN_APP_FAILURE

**Throws**
- OException - OExceptions are thrown under the following conditions: - DMS is not licensed - A valid file path is not provided - The file specified in the file path does not exist

**AvsFunction:** DOCGEN_PrintDocumentDefault

**Example:** package com.customer.DMS; import com.olf.openjvs.DocGen; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; public class DMS_SD_PrintDocument implements IScript { public void execute(IContainerContext context) throws OException { String documentFileSystemPath = "C:\\Documents\\TestDocument.doc"; DocGen.printDocument(documentFileSystemPath); String documentDatabasePath = "/User/DMS_Repository/Categories/Confirms/DocumentTypes/Confirm_Swap/Documents/"; String documentName = "Confirm_12345.doc"; DocGen.printDocument(documentDatabasePath + documentName); } }

### `getBarcodeValue`

```java
public static java.lang.String getBarcodeValue(java.lang.String filePath, java.lang.String barcodeContentControlName) throws OException
```

This method will go into a DMS document and return the string value of the barcode specified by the barcode content control name. PREREQUISITES: DMS must be properly installed MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- filePath - The path of the file that contains a barcode
- barcodeContentControlName - Name of the barcode to be extracted

**Returns:** On success, this method will return the value of the barcode. On failure, this method will return NULL

**Throws**
- OException - OExceptions are thrown under the following conditions: - DMS is not licensed - A valid file path or barcode content control name is not provided - The file specfied in the file path does not exist - A valid launch command could not be generated

**AvsFunction:** DOCGEN_GetBarcodeValue

**Example:** package com.customer.DMS; import com.olf.openjvs.DocGen; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.OConsole; public class DMS_SD_GetBarcodeValue implements IScript { @Override public void execute(IContainerContext arg0) throws OException { String documentDatabasePath = "/User/DMS_Repository/Categories/Confirmations/DocumentTypes/Confirm_Swap_TR/Documents/waterMarkTemplate/"; String documentName = "markedDoc.olx"; String barcodeContentControlName = "adminName"; String value = DocGen.getBarcodeValue(documentDatabasePath + documentName, barcodeContentControlName); OConsole.oprint(value); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public static final String file_name = "C:\\Nomination_Document_03162010_2.olx"; public static final int file_id = 23031; public void execute(IContainerContext context) throws OException { int doc_category, doc_type, output_type, doc_status, src_col, retval; String xml_data, mapping_data; Table src_data; src_data = Table.tableNew(); DocGen.openDocument(file_name); doc_category = 0; doc_type = 0; output_type = 0; doc_status = 0; src_col = 0; xml_data = ""; mapping_data = ""; try { retval = DocGen.saveDocInfo(file_id, file_name, 0, doc_category, doc_type, 0, output_type, doc_status, xml_data, mapping_data, src_data, src_col); } catch (OException oEx) { // do nothing } src_data.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public static final String file_name = "C:\\Nomination_Document_03162010_2.olx"; public static final int file_id = 23031; public void execute(IContainerContext context) throws OException { int doc_category, doc_type, output_type, doc_status, src_col, retval; String xml_data, mapping_data, recipient; Table src_data; src_data = Table.tableNew(); DocGen.openDocument(file_name); doc_category = 0; doc_type = 0; output_type = 0; doc_status = 0; src_col = 0; xml_data = ""; mapping_data = ""; recipient = ""; try { retval = DocGen.saveDocInfo(file_id, file_name, 0, doc_category, doc_type, 0, output_type, doc_status, xml_data, mapping_data, src_data, src_col, recipient); } catch (OException oEx) { // do nothing } src_data.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public static final String file_name = "C:\\Nomination_Document_03162010_2.olx"; public static final int file_id = 23031; public void execute(IContainerContext context) throws OException { int data_id; DocGen.openDocument(file_name); try { DocGen.deleteFileDetails(file_id); } catch (OException oEx) { // do nothing } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public static final String file_name = "C:\\Nomination_Document_03162010_2.olx"; public static final int file_id = 23031; public void execute(IContainerContext context) throws OException { int data_id; DocGen.openDocument(file_name); data_id = 312; //data to be deleted try { DocGen.deleteFileDetail(file_id, data_id); } catch (OException oEx) { // do nothing } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ra_DocumentOpenerererer implements IScript { public static final String file_name = "C:\\Nomination_Document_03162010_2.olx"; public static final int file_id = 23031; @Override public void execute(IContainerContext context) throws OException { int retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); try { OConsole.oprint("Example opening two instances of the Document Editor"); OConsole.oprint("Opening first document by file name: " + file_name + "/n"); retval = DocGen.openDocument(file_name); OConsole.oprint("Successful: " + (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()? "Yes" : "No")); OConsole.oprint("Opening first document by file id: " + file_id + "/n"); retval = DocGen.openDocument(file_id); OConsole.oprint("Successful:" + (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()? "Yes" : "No")); OConsole.oprint("Finished opening documents"); } catch (OException oEx) { OConsole.oprint("An exception was thrown while trying to open documents! " + oEx.getMessage()); } } }
```

```java
package com.customer.ra_Test; import java.io.*; import com.olf.openjvs.DocGen; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; public class ra_DocGenFunctionTest implements IScript { @Override public void execute(IContainerContext context) throws OException { int output_type = 0; String xmlData = ""; try { BufferedReader in = new BufferedReader(new FileReader("C:\\Nominations.xml")); String str; while ((str = in.readLine()) != null) { xmlData += str; } in.close(); } catch (IOException e) { } int retval; try { retval = DocGen.generateDocument("/User/Doc_Repository/Categories/Nominations/DocumentTypes/Nominations/Templates/test_7_28.olt", "/User/Doc_Repository/Categories/Nominations/DocumentTypes/Nominations/Documents/test_7_28/testDoc1.olx", xmlData); } catch (OException){ OConsole.oprint("FAIL!"); } OConsole.oprint("Success!!"); } }
```

```java
package com.customer.ra_Test; import java.io.*; import com.olf.openjvs.DocGen; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; public class ra_DocGenFunctionTest implements IScript { @Override public void execute(IContainerContext context) throws OException { int output_type = 0; String xmlData = ""; String mappingData = ""; String clientData = ""; try { BufferedReader in = new BufferedReader(new FileReader("C:\\Nominations.xml")); String str; while ((str = in.readLine()) != null) { xmlData += str; } in.close(); } catch (IOException e) { } try { BufferedReader in = new BufferedReader(new FileReader("C:\\MappingData.xml")); String str; while ((str = in.readLine()) != null) { mappingData += str; } in.close(); } catch (IOException e) { } try { BufferedReader in = new BufferedReader(new FileReader("C:\\ClientData.xml")); String str; while ((str = in.readLine()) != null) { clientData += str; } in.close(); } catch (IOException e) { } int retval; try { retval = DocGen.generateDocument("/User/Doc_Repository/Categories/Nominations/DocumentTypes/Nominations/Templates/test_7_28.olt", "/User/RA_Test/4.olx", xmlData, mappingData, output_type, 0, "category", "docType", clientData, "C:\\CopyLocation\\"); } catch (OException){ OConsole.oprint("FAIL!"); } OConsole.oprint("Success!!"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ra_DocumentOpenerererer implements IScript { public static final int file_id = 23031; public static final int version_num = 1; @Override public void execute(IContainerContext context) throws OException { int retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); try { OConsole.oprint("Opening document by file id and version number: " + file_id + "/n"); retval = DocGen.openDocument(file_id, version_num); OConsole.oprint("If we got here, we were successful!\n"); } catch (OException oEx) { OConsole.oprint("An exception was thrown while trying to open the document! " + oEx.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ra_DocumentOpenerererer implements IScript { public static final String file_name = "C:\\Nomination_Document_03162010_2.olx"; public static final int version_num = 1; @Override public void execute(IContainerContext context) throws OException { int retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); try { OConsole.oprint("Opening document by file name and version number: " + file_name + "\n"); DocGen.openDocument(file_name, version_num); OConsole.oprint("If we got here, we were successful!\n"); } catch (OException oEx) { OConsole.oprint("An exception was thrown while trying to open the document! " + oEx.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DMS_LaunchDocumentRepositoryManager implements IScript { public void execute(IContainerContext context) throws OException { String dmsDirectory = DocGen.getDmsDirectory(); SystemUtil.createProcess(dmsDirectory + "\\Olf.DG.DocumentRepositoryManager.exe"); } }
```

```java
package com.customer.testconvertfiletype; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class testConvertFileType implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Attempting to convert file/n"); //Path is the full path to the document you want to convert String sourceFile = "/User/DMS_Repository/Categories/Confirmations/DocumentTypes/Confirm_Swap_TR/Documents/confirmTemplate/confirmDoc.olx"; String destinationFile = "C:\\DMS_Documents\\confirmDoc.pdf"; DocGen.convertFileType(sourceFile, OLFDOC_OUTPUT_TYPE_ENUM.OLFDOC_OUTPUT_TYPE_PDF.toInt(), destinationFile); OConsole.oprint("If we got here, we were successful!\n"); } catch (OException oEx) { OConsole.oprint("An exception was thrown while trying to convert document type!" + oEx.getMessage()); } } }
```

```java
package com.customer.testremovewatermark; import com.olf.openjvs.*; public class testRemoveWaterMarkScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Attempting to remove watermark/n"); Table dmsDocumentsTable = Table.tableNew(); DBaseTable.execISql(dmsDocumentsTable, "select * from file_object where lower(file_object_name) LIKE ('%.olx')"); //This will query file_object for any DMS Documents if(dmsDocumentsTable.getNumRows() > 0) { DocGen.removeWatermark(dmsDocumentsTable.getInt("node_id", 1); //If it found a document, it will select the first one and call removeWatermark. OConsole.oprint("If we got here, we were successful!\n"); } else OConsole.oprint("If we got here, the query did not return results!\n"); } catch (OException oEx) { OConsole.oprint("An exception was thrown while trying to remove the watermark! " + oEx.getMessage()); } } }
```

```java
package com.customer.testremovewatermark; import com.olf.openjvs.*; public class testRemoveWaterMarkScript implements IScript { public void execute(IContainerContext context) throws OException { try { OConsole.oprint("Attempting to remove watermark/n"); //Path is the full path to the document you want to remove the watermark. String path = "\\User\\DMS_Repository\\Categories\\Confirmations\\DocumentTypes\\Confirm_Swap_TR\\Documents\\watermarkDocument.olx"; DocGen.removeWatermark(path); OConsole.oprint("If we got here, we were successful!\n"); } catch (OException oEx) { OConsole.oprint("An exception was thrown while trying to remove the watermark! " + oEx.getMessage()); } } }
```

```java
import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.*; public class GenerateDocAsStringTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { String s = DocGen.generateDocumentAsString("/User/DMS_Repository/Categories/Confirmations/DocumentTypes/Confirm_Swap_TR/Templates/NewTemplate.olt", "C:\\Temp\\myxmldata.xml", ""); OConsole.oprint(s); } }
```

```java
package com.customer.DMS; import java.io.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DMS_ImportDmsMapData implements IScript { public void execute(IContainerContext context) throws OException { Table importData; String xmlData; String xmlFileName = "C:/temp/myfile.xml"; try { BufferedReader in = new BufferedReader(new FileReader(xmlFileName)); String str; while ((str = in.readLine()) != null) { xmlData += str; } in.close(); } catch (IOException e) { } importData = Table.tableNew("import_table"); DocGen.readAndValidateDmsImportData(importData, xmlData); DocGen.saveDmsImportData(importData); } }
```

```java
package com.customer.DMS; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DMS_ExportDmsMapData implements IScript { public void execute(IContainerContext context) throws OException { String path = "C:/temp/myfile.xml"; DocGen.exportDmsMapData(path); } }
```

```java
package com.customer.testconvertfiletype; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class testConvertFileType implements IScript { public void execute(IContainerContext context) throws OException { int retval = DocGen.isLicensed(); Oconsole.oprint("DocGen.isLicensed returned: " + retval + "\n"); } }
```

```java
package standard.report; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.*; public class SignatureTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { String filePath = "C:/mytestdoc.olx"; String signaturePlaceHolder = "mySignature"; String signatureUsername = "administrator"; DocGen.signDocument(filePath, signaturePlaceHolder, signatureUsername); } }
```

```java
public class ra_DocumentOpenerererer implements IScript { public static final String file_name = "C:\\Nomination_Document_03162010_2.olx"; public static final int file_id = 23031; public static final int version_num = 1; @Override public void execute(IContainerContext context) throws OException { int retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); try { OConsole.oprint("Example opening two instances of the Document Editor"); OConsole.oprint("Opening first document by file name and version number: " + file_name + "/n"); retval = DocGen.openDocument(file_name, version_num, 1); OConsole.oprint("Successful: " + (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()? "Yes" : "No")); OConsole.oprint("Opening first document by file id and version number: " + file_id + "/n"); retval = DocGen.openDocument(file_id, version_num, 1); OConsole.oprint("Successful:" + (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()? "Yes" : "No")); OConsole.oprint("Finished opening documents"); } catch (OException oEx) { OConsole.oprint("An exception was thrown while trying to open documents! " + oEx.getMessage()); } } }
```

```java
public class ra_DocumentOpenerererer implements IScript { public static final String file_name = "C:\\Nomination_Document_03162010_2.olx"; public static final int file_id = 23031; public static final int version_num = 1; @Override public void execute(IContainerContext context) throws OException { int retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); try { OConsole.oprint("Example opening two instances of the Document Editor"); OConsole.oprint("Opening first document as read-only by file name and version number: " + file_name + "/n"); retval = DocGen.openDocument(file_name, version_num, 1); OConsole.oprint("Successful: " + (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()? "Yes" : "No")); OConsole.oprint("Opening first document as editable by file id and version number: " + file_id + "/n"); retval = DocGen.openDocument(file_id, version_num, 1); OConsole.oprint("Successful:" + (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()? "Yes" : "No")); OConsole.oprint("Finished opening documents"); } catch (OException oEx) { OConsole.oprint("An exception was thrown while trying to open documents! " + oEx.getMessage()); } } }
```

```java
package com.customer.DMS.DocumentGeneratorScripts; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DocGen; public class ExtractErrorLog implements IScript { @Override public void execute(IContainerContext context) throws OException { String filePath; filePath = "C:\\doc1.olx"; OConsole.oprint(DocGen.extractErrorLog(filePath)); } }
```

```java
package com.customer.DMS; import com.olf.openjvs.DocGen; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; public class DMS_SD_PrintDocument implements IScript { public void execute(IContainerContext context) throws OException { String documentFileSystemPath = "C:\\Documents\\TestDocument.doc"; String printerName = "4th - West B (local)"; DocGen.printDocument(documentFileSystemPath, printerName); String documentDatabasePath = "/User/DMS_Repository/Categories/Confirms/DocumentTypes/Confirm_Swap/Documents/"; String documentName = "Confirm_12345.doc"; DocGen.printDocument(documentDatabasePath + documentName, printerName); } }
```

```java
package com.customer.DMS; import com.olf.openjvs.DocGen; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; public class DMS_SD_PrintDocument implements IScript { public void execute(IContainerContext context) throws OException { String documentFileSystemPath = "C:\\Documents\\TestDocument.doc"; DocGen.printDocument(documentFileSystemPath); String documentDatabasePath = "/User/DMS_Repository/Categories/Confirms/DocumentTypes/Confirm_Swap/Documents/"; String documentName = "Confirm_12345.doc"; DocGen.printDocument(documentDatabasePath + documentName); } }
```

```java
package com.customer.DMS; import com.olf.openjvs.DocGen; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.OConsole; public class DMS_SD_GetBarcodeValue implements IScript { @Override public void execute(IContainerContext arg0) throws OException { String documentDatabasePath = "/User/DMS_Repository/Categories/Confirmations/DocumentTypes/Confirm_Swap_TR/Documents/waterMarkTemplate/"; String documentName = "markedDoc.olx"; String barcodeContentControlName = "adminName"; String value = DocGen.getBarcodeValue(documentDatabasePath + documentName, barcodeContentControlName); OConsole.oprint(value); } }
```

## Provenance

Embedded pages: `DocGen.html`, `DocGen_1.html`
