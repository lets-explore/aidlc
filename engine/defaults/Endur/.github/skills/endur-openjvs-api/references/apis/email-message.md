# EmailMessage

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class EmailMessage extends OIntPtr implements java.lang.AutoCloseable`

This class provides the methods to write an Email Message

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static EmailMessage wrapCPtr(long cPtr, boolean ownPtr)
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

### `getSender`

```java
public java.lang.String getSender() throws OException
```

The method will retrieve the value of "From" field for the given the Email Message MINIMUM_SYSTEM_VERSION: V10R2

**Returns:** The method will return NULL on failure and a valid string on success.

**Throws**
- OException

**AvsFunction:** EmailMessage_GetSender

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment OConsole.oprint("Email sent from: " + mymessage.getSender()); mymessage.send("Mail"); } }

### `addRecipients`

```java
public int addRecipients(java.lang.String recipients) throws OException
```

This method will allow the user to add the Recipients "To" field of an email message. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- recipients - Recipient email addresses, seperated with ';' (semi-colon)

**Throws**
- OException - The method will thrown an OException on failure.

**AvsFunction:** EmailMessage_AddRecipients

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.send("Mail"); } }

### `getRecipients`

```java
public java.lang.String getRecipients() throws OException
```

The method will retrieve the list of all Recipients listed under the "To" field of the email message. The returned email addresses will be seperated by a ';' (semi-colon) MINIMUM_SYSTEM_VERSION: V10R2

**Returns:** The method will return NULL on failure and a valid string of recipients seperated by ';' (semi-colon) on success.

**Throws**
- OException

**AvsFunction:** SCRIPT_EmailMessage_GetRecipients

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment String recipient_str = mymessage.getRecipients(); OConsole.oprint("'To' field Recipients : " + recipient_str); mymessage.send("Mail"); } }

### `addCC`

```java
public int addCC(java.lang.String recipients) throws OException
```

The method allows the User to insert Recipient addresses to the "CC" field of the Email message. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- recipients - List of addresses seperated by a ';' (semi-colon)

**Throws**
- OException - The method will thrown an OException on failure.

**AvsFunction:** EmailMessage_AddCC

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.send("Mail"); } }

### `getCC`

```java
public java.lang.String getCC() throws OException
```

The method will retrieve the list of all Recipients listed under the "CC" field of the email message. The returned email addresses will be seperated by a ';' (semi-colon) MINIMUM_SYSTEM_VERSION: V10R2

**Returns:** The method will return NULL on failure and a valid string of CC recipients seperated by ';' (semi-colon) on success.

**Throws**
- OException

**AvsFunction:** SCRIPT_EmailMessage_GetCC

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment String recipient_str = mymessage.getCC(); OConsole.oprint("CC Recipients : " + recipient_str); mymessage.send("Mail"); } }

### `addBCC`

```java
public int addBCC(java.lang.String recipients) throws OException
```

The method allows the User to add Recipient email address to the "BCC" field of the Email message. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- recipients - List of email addresses seperated by a ';' (semi-colon)

**Throws**
- OException - The method will thrown an OException on failure.

**AvsFunction:** EmailMessage_AddBCC

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addBCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.send("Mail"); } }

### `getBCC`

```java
public java.lang.String getBCC() throws OException
```

The method will retrieve the list of all Recipients listed under the "BCC" field of the email message. The returned email addresses will be seperated by a ';' (semi-colon) MINIMUM_SYSTEM_VERSION: V10R2

**Returns:** The method will return NULL on failure and a valid string of BCC recipients seperated by ';' (semi-colon) on success.

**Throws**
- OException

**AvsFunction:** SCRIPT_EmailMessage_GetBCC

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.OConsole; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addBCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment String recipient_str = mymessage.getBCC(); OConsole.oprint("BCC Recipients : " + recipient_str); mymessage.send("Mail"); } }

### `addSubject`

```java
public int addSubject(java.lang.String subject) throws OException
```

The method allows the User to fill the "Subject" field of the Email message MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- subject - Subject

**Throws**
- OException - The method will thrown an OException on failure.

**AvsFunction:** EmailMessage_AddSubject

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.send("Mail"); } }

### `getSubject`

```java
public java.lang.String getSubject() throws OException
```

The method retrieves the Subject of the Email message MINIMUM_SYSTEM_VERSION: V10R2

**Returns:** The method will return NULL on failure and a valid string on success.

**Throws**
- OException

**AvsFunction:** EmailMessage_GetSubject

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment OConsole.oprint("Subject for email: " + mymessage.getSubject()); mymessage.send("Mail"); } }

### `addBodyText`

```java
public int addBodyText(java.lang.String body_text, EMAIL_MESSAGE_TYPE message_type) throws OException
```

The method allows the user to enter the Body of the Email message. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- body_text - Body
- message_type - Type of text. HTML/PLAIN

**Throws**
- OException - The method will thrown an OException on failure.

**AvsFunction:** EmailMessage_AddBodyText

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.send("Mail"); } }

### `getBodyText`

```java
public java.lang.String getBodyText() throws OException
```

The method retrieves the body of the email. MINIMUM_SYSTEM_VERSION: V10R2

**Returns:** The method will return NULL on failure and a valid string on success.

**Throws**
- OException

**AvsFunction:** EmailMessage_GetBodyText

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment String body_text = mymessage.getBodyText(); OConsole.oprint("Body Text for email : " + body_text); mymessage.send("Mail"); } }

### `getBodyTextType`

```java
public int getBodyTextType() throws OException
```

The method retrieves the type of body text for the Email message. The type could be text/plain or text/html MINIMUM_SYSTEM_VERSION: V10R2

**Returns:** The method will return either 0,1,2 on success which corresponds to the enumeration class com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE;

**Throws**
- OException

**AvsFunction:** EmailMessage_GetBodyTextType

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment String body_text = mymessage.getBodyText(); OConsole.oprint("Body Text for email : " + body_text); OConsole.oprint("Type of Body Text for email : " + EMAIL_MESSAGE_TYPE.fromInt(mymessage.getBodyTextType()).toString()); mymessage.send("Mail"); } }

### `getAttachments`

```java
public java.lang.String getAttachments() throws OException
```

The method will retrieve the list of all Attachments of the email message, seperated by a ';' (semi-colon) MINIMUM_SYSTEM_VERSION: V10R2

**Returns:** The method will return NULL on failure and a valid string of attachments seperated by ';' (semi-colon) on success.

**Throws**
- OException

**AvsFunction:** SCRIPT_EmailMessage_GetAttachments

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.OConsole; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment String attachments_str = mymessage.getAttachments(); OConsole.oprint("Attachments for email are : " + attachments_str); mymessage.send("Mail"); } }

### `getInstanceId`

```java
public int getInstanceId() throws OException
```

The method return the email instance id for the EmailMessage object, i.e the Ops Server run id for this EmailMessage. MINIMUM_SYSTEM_VERSION: V10R2

**Returns:** The method will return an integer >0 on success.

**Throws**
- OException

**AvsFunction:** EmailMessgae_GetInstanceId

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.OConsole; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment OConsole.oprint("Ops service run id for email : " + mymessage.getInstanceId()); mymessage.send("Mail"); } }

### `convertToTable`

```java
public Table convertToTable() throws OException
```

The function will return a Table Format of the EmailMessage object. MINIMUM_SYSTEM_VERSION: V10R2

**Returns:** The method will return a valid Table object on success, NULL on failure.

**Throws**
- OException

**AvsFunction:** EmailMessage_ConvertToTable

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.Table; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); Table emailMessageTable; mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); emailMessageTable = mymessage.convertToTable(); emailMessageTable.viewTable(); } }

### `send`

```java
public int send(java.lang.String service_name) throws OException
```

The method is used to Send out email. Based on the value of the property "Certified Messaging" set of the service method (set to 'Yes') , the message will be logged with OpServices. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- service_name - Name of the Mail Service to be used to sent Email Message

**Throws**
- OException - The method will thrown an OException on failure.

**AvsFunction:** EmailMessage_Send

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.send("Mail"); } }

### `send`

```java
public int send() throws OException
```

The method is used to Send out email. Based on the value of the property "Certified Messaging" set of the service method (set to 'Yes') , the message will be logged with OpServices. MINIMUM_SYSTEM_VERSION: V12

**Throws**
- OException - The method will thrown an OException on failure.

**AvsFunction:** EmailMessage_SendByServiceId

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.Services; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.send(); } }

### `send`

```java
public int send(int service_id) throws OException
```

The method is used to Send out email. Based on the value of the property "Certified Messaging" set of the service method (set to 'Yes') , the message will be logged with OpServices. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- service_id - Service Id of the Mail Service to be used

**Throws**
- OException - The method will thrown an OException on failure.

**AvsFunction:** EmailMessage_SendByServiceId

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.Services; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.send(Services.serviceGetServiceId("Mail")); } }

### `sendCertified`

```java
public int sendCertified(java.lang.String service_name) throws OException
```

The method gives the ability to send out the certified Emails. Based on the value of the property "Certified Messaging" set of the service method (set to either 'Yes' or 'Per Message Basis'), the message will be logged with OpServices. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- service_name - Name of the Mail Service to be used.

**Throws**
- OException - The method will thrown an OException on failure.

**AvsFunction:** EmailMessage_SendCertified

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.sendCertified("Mail"); } }

### `addAttachments`

```java
public int addAttachments(java.lang.String attachments, int isDirNodeFile, java.lang.String output_doc_path) throws OException
```

The method allows the user to add Attachments to the Email Message. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- attachments - String of attachments seperated by a ';' (semi-colon)
- isDirNodeFile - Flag to indicated if the attachments are DIR node files. Specify 1 for TRUE and 0 for FALSE
- output_doc_path - Output Document path for the DIR Node files

**Throws**
- OException - The method will thrown an OException on failure.

**AvsFunction:** EmailMessage_AddAttachments

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.send("Mail"); } }

### `addReplyTo`

```java
public int addReplyTo(java.lang.String recipients) throws OException
```

The method will set the recipients for the ReplyTo functionality of Message. This will further call the function MimeMessage.setReplyTo(Address[] addresses) internally. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- recipients - Recipients to be used for ReplyTo

**Throws**
- OException - The method will thrown an OException on failure.

**AvsFunction:** EmailMessage_AddReplyTo

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addReplyTo("bcde@gmail.com;ghi@gmail.com"); mymessage.send("Mail"); } }

### `getReplyTo`

```java
public java.lang.String getReplyTo() throws OException
```

The method will return all recipients set for the ReplyTo functionality of the message MINIMUM_SYSTEM_VERSION: V10R2

**Returns:** The method will return NULL on failure and a valid string of recipients for 'Reply To' seperated by ';' (semi-colon) on success.

**Throws**
- OException

**AvsFunction:** SCRIPT_EmailMessage_GetReplyTo

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.OConsole; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addReplyTo("bcde@gmail.com;ghi@gmail.com"); Oconsole.oprint("Recipients for ReplyTo: " + mymessage.getReplyTo()); mymessage.send("Mail"); } }

### `setSendDate`

```java
public int setSendDate() throws OException
```

The method will set the SendDate flag on the message. This will result in calling MimeMessage.setSendDate() on the Mime Message internally. MINIMUM_SYSTEM_VERSION: V10R2

**Throws**
- OException - The method will thrown an OException on failure.

**AvsFunction:** EmailMessage_SetSendDateFlag

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.setSendDate(); mymessage.sendCertified("Mail"); } }

### `getSendDateFlag`

```java
public int getSendDateFlag() throws OException
```

The method will return the Flag set if the API should set the SendDate MINIMUM_SYSTEM_VERSION: V10R2

**Throws**
- OException

**AvsFunction:** EmailMessage_GetSendDateFlag

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.setSendDate(); OConsole.oprint("Send Date flag set to: " + mymessage.getSendDateFlag()); mymessage.send("Mail"); } }

### `addStringAttachment`

```java
public int addStringAttachment(java.lang.String str_value, java.lang.String file_name) throws OException
```

The method allows the user to programmatically create attachments with contents in a String variable. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- str_value - Attachment content
- file_name - Name of the file that will be created with the contents in String variable.

**Throws**
- OException - The method will thrown an OException on failure.

**AvsFunction:** EmailMessage_AddStringAttachments

**Example:** import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addStringAttachment("<?xml version=\"1.0\" ?><test><command>Hello</command></test>", "myxml.xml"); mymessage.send("Mail"); } }

### `getStringAttachmentFileNames`

```java
public java.lang.String getStringAttachmentFileNames() throws OException
```

The method will return a string with all the file names to be created as Attachments, The names will be seperated by ';' (semi-colon) MINIMUM_SYSTEM_VERSION: V10R2

**Returns:** The method will return NULL on failure and a valid string of FileNames to be created as attachments seperated by ';' (semi-colon) on success.

**Throws**
- OException

**AvsFunction:** SCRIPT_EmailMessage_GetStringAttachmentFileNames

**Example:** import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addStringAttachment("<?xml version=\"1.0\" ?><test><command>Hello</command></test>", "myxml.xml"); String attachments_str = mymessage.getStringAttachmentFileNames(); OConsole.oprint("Attachment File names for email are : " + attachments_str); mymessage.send("Mail"); } }

### `sendCertified`

```java
public int sendCertified() throws OException
```

The method gives the ability to send out the certified Emails. Based on the value of the property "Certified Messaging" set of the service method (set to either 'Yes' or 'Per Message Basis'), the message will be logged with OpServices. PREREQUISITES: The method will thrown an OException on failure. MINIMUM_SYSTEM_VERSION: V12

**Throws**
- OException

**AvsFunction:** EmailMessage_SendCertifiedByServiceId

**Example:** import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.Services; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.sendCertified(); } }

### `sendCertified`

```java
public int sendCertified(int service_id) throws OException
```

The method gives the ability to send out the certified Emails. Based on the value of the property "Certified Messaging" set of the service method (set to either 'Yes' or 'Per Message Basis'), the message will be logged with OpServices. PREREQUISITES: The method will thrown an OException on failure. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- service_id - Service Id of the Mail service to be used.

**Throws**
- OException

**AvsFunction:** EmailMessage_SendCertifiedByServiceId

**Example:** import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.Services; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.sendCertified(Services.serviceGetServiceId("Mail")); } }

### `sendAs`

```java
public int sendAs(java.lang.String sendAs, java.lang.String service_name) throws OException
```

The method is used to Send out email as another user/email address. Based on the value of the property "Certified Messaging" set of the service method (set to 'Yes') , the message will be logged with OpServices. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- sendAs - Email address/user name to be used to send out this email
- service_name - Name of the Mail service to be used.

**Throws**
- OException - The method will thrown an OException on failure.

**AvsFunction:** EmailMessage_SendAs

**Example:** import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.sendAs("abc@noreply.com","Mail"); } }

### `sendAs`

```java
public int sendAs(java.lang.String sendAs) throws OException
```

The method is used to Send out email as another user/email address. Based on the value of the property "Certified Messaging" set of the service method (set to 'Yes') , the message will be logged with OpServices. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- sendAs - Email address/user name to be used to send out this email

**Throws**
- OException - The method will thrown an OException on failure.

**AvsFunction:** EmailMessage_SendAsByServiceId

**Example:** import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.sendAs(); } }

### `sendAs`

```java
public int sendAs(java.lang.String sendAs, int service_id) throws OException
```

The method is used to Send out email as another user/email address. Based on the value of the property "Certified Messaging" set of the service method (set to 'Yes') , the message will be logged with OpServices. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- sendAs - Email address/user name to be used to send out this email
- service_id - Service Id of the mail service.

**Throws**
- OException - The method will thrown an OException on failure.

**AvsFunction:** EmailMessage_SendAsByServiceId

**Example:** import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.sendAs("abc@noreply.com",Services.serviceGetServiceId("Mail")); } }

### `certifiedSendAs`

```java
public int certifiedSendAs(java.lang.String sendAs, java.lang.String service_name) throws OException
```

The method gives the ability to send out the certified Emails as another user/email address. Based on the value of the property "Certified Messaging" set of the service method (set to either 'Yes' or 'Per Message Basis'), the message will be logged with OpServices. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- sendAs - Email address/user name to be used to send out this email.
- service_name - Name of the Mail service to be used.

**Throws**
- OException - The method will thrown an OException on failure.

**AvsFunction:** EmailMessage_CertifiedSendAs

**Example:** import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.certifiedSendAs("abc@noreply.com","Mail"); } }

### `certifiedSendAs`

```java
public int certifiedSendAs(java.lang.String sendAs, int service_id) throws OException
```

The method gives the ability to send out the certified Emails as another user/email address. Based on the value of the property "Certified Messaging" set of the service method (set to either 'Yes' or 'Per Message Basis'), the message will be logged with OpServices. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- sendAs - Email address/user name to be used to send out this email.
- service_id - Service Id of the Mail Service.

**Throws**
- OException - The method will thrown an OException on failure.

**AvsFunction:** EmailMessage_CertifiedSendAsByServiceId

**Example:** import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.certifiedSendAs("abc@noreply.com",Services.serviceGetServiceId("Mail")); } }

### `getStringAttachmentContent`

```java
public java.lang.String getStringAttachmentContent(java.lang.String file_name) throws OException
```

The method will return the contents of the attachment to be created, for the given FileName. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- file_name - Name of the Attachment File related with these contents.

**Returns:** The method will return NULL on failure and a valid string on success.

**Throws**
- OException

**AvsFunction:** SCRIPT_EmailMessage_GetStringAttachmentContent

**Example:** import java.util.StringTokenizer; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); mymessage.addStringAttachment("<?xml version=\"1.0\" ?><test><command>Hello</command></test>", "myxml.xml"); String attachments_str = mymessage.getStringAttachmentFileNames(); OConsole.oprint("\nAttachment File names for email are : " + attachments_str); attachments_str = mymessage.getStringAttachmentFileNames(); StringTokenizer tokenizer = new StringTokenizer(attachments_str ,";", false); while(tokenizer.hasMoreTokens()){ String file_name = tokenizer.nextToken(); OConsole.oprint("\nContents of Attachment File: " + file_name + ", are : " + mymessage.getStringAttachmentContent(file_name)); } mymessage.send("Mail"); } }

### `setPartialSend`

```java
public int setPartialSend() throws OException
```

The method will set the Partial Send flag on the Email Message. When the value of the Mail service property "Use Partial Send" is set to 'Per Message Basis', setting the flag will direct the Mail Service to use the Partial Send functionality. MINIMUM_SYSTEM_VERSION: V10R2

**Throws**
- OException - The method will throw an OException on failure.

**AvsFunction:** EmailMessage_SetPartialSendFlag

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.Services; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { try{ EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.setPartialSend(); mymessage.send(Services.serviceGetServiceId("Mail")); }catch (OException e){ OConsole.oprint("Exception Occured: " + e.getMessage()); } } }

### `getPartialSend`

```java
public int getPartialSend() throws OException
```

The method will retrieve the Partial Send flag on the Email Message. When the value of the Mail service property "Use Partial Send" is set to 'Per Message Basis', setting the flag will direct the Mail Service to use the Partial Send functionality. MINIMUM_SYSTEM_VERSION: V10R2

**Returns:** The method will return 1(TRUE) or 0 (FALSE) on SUCCESS, and value < 0 on failure.

**Throws**
- OException

**AvsFunction:** EmailMessage_GetPartialSendFlag

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.Services; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { try{ EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.setPartialSend(); OConsole.oprint("Partial Send flag set to: " + mymessage.getPartialSend()); mymessage.send(Services.serviceGetServiceId("Mail")); }catch (OException e){ OConsole.oprint("Exception Occured: " + e.getMessage()); } } }

### `EmailMessage_Destroy`

```java
public static void EmailMessage_Destroy( EmailMessage emailMessage)
```

Destroys the OLF Email Message MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- emailMessage -

**AvsFunction:** EmailMessage_Destroy

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.send("Mail"); EmailMessage.EmailMessage_Destroy(mymessage); } }

### `createFromTable`

```java
public static EmailMessage createFromTable( Table table) throws OException
```

Creates an object of EmailMessage from the given Table. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- table - Source Table

**Returns:** The method will return a valid EmailMessage object on success, NULL on failure.

**Throws**
- OException

**AvsFunction:** EmailMessage_CreateFromTable

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.Table; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); argt.viewTable(); Table smtp_props = argt.getTable("mail_server_properties", 1); Table emailHandletbl = argt.getTable("emailHandle", 1); EmailMessage emailMessage = EmailMessage.createFromTable(emailHandletbl); OConsole.oprint("\nSender: " + emailMessage.getSender()); OConsole.oprint("\nSubject: " + emailMessage.getSubject()); OConsole.oprint("\nRecipients (To): " + emailMessage.getRecipients()); OConsole.oprint("\nRecipients (CC): " + emailMessage.getCC()); OConsole.oprint("\nRecipients (BCC): " + emailMessage.getBCC()); } }

### `create`

```java
public static EmailMessage create() throws OException
```

The method creates an object of EmailMessage MINIMUM_SYSTEM_VERSION: V10R2

**Returns:** The method will return a valid EmailMessage object on success, NULL on failure.

**Throws**
- OException

**AvsFunction:** EmailMessage_Create

**Example:** import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.send("Mail"); } }

## Source examples

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment OConsole.oprint("Email sent from: " + mymessage.getSender()); mymessage.send("Mail"); } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.send("Mail"); } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment String recipient_str = mymessage.getRecipients(); OConsole.oprint("'To' field Recipients : " + recipient_str); mymessage.send("Mail"); } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.send("Mail"); } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment String recipient_str = mymessage.getCC(); OConsole.oprint("CC Recipients : " + recipient_str); mymessage.send("Mail"); } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addBCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.send("Mail"); } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.OConsole; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addBCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment String recipient_str = mymessage.getBCC(); OConsole.oprint("BCC Recipients : " + recipient_str); mymessage.send("Mail"); } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment OConsole.oprint("Subject for email: " + mymessage.getSubject()); mymessage.send("Mail"); } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment String body_text = mymessage.getBodyText(); OConsole.oprint("Body Text for email : " + body_text); mymessage.send("Mail"); } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment String body_text = mymessage.getBodyText(); OConsole.oprint("Body Text for email : " + body_text); OConsole.oprint("Type of Body Text for email : " + EMAIL_MESSAGE_TYPE.fromInt(mymessage.getBodyTextType()).toString()); mymessage.send("Mail"); } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.OConsole; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment String attachments_str = mymessage.getAttachments(); OConsole.oprint("Attachments for email are : " + attachments_str); mymessage.send("Mail"); } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.OConsole; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment OConsole.oprint("Ops service run id for email : " + mymessage.getInstanceId()); mymessage.send("Mail"); } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.Table; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); Table emailMessageTable; mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); emailMessageTable = mymessage.convertToTable(); emailMessageTable.viewTable(); } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.send("Mail"); } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.Services; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.send(); } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.Services; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.send(Services.serviceGetServiceId("Mail")); } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.sendCertified("Mail"); } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.send("Mail"); } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addReplyTo("bcde@gmail.com;ghi@gmail.com"); mymessage.send("Mail"); } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.OConsole; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addReplyTo("bcde@gmail.com;ghi@gmail.com"); Oconsole.oprint("Recipients for ReplyTo: " + mymessage.getReplyTo()); mymessage.send("Mail"); } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.setSendDate(); mymessage.sendCertified("Mail"); } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.setSendDate(); OConsole.oprint("Send Date flag set to: " + mymessage.getSendDateFlag()); mymessage.send("Mail"); } }
```

```java
import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addStringAttachment("<?xml version=\"1.0\" ?><test><command>Hello</command></test>", "myxml.xml"); mymessage.send("Mail"); } }
```

```java
import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addStringAttachment("<?xml version=\"1.0\" ?><test><command>Hello</command></test>", "myxml.xml"); String attachments_str = mymessage.getStringAttachmentFileNames(); OConsole.oprint("Attachment File names for email are : " + attachments_str); mymessage.send("Mail"); } }
```

```java
import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.Services; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.sendCertified(); } }
```

```java
import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.Services; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.sendCertified(Services.serviceGetServiceId("Mail")); } }
```

```java
import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.sendAs("abc@noreply.com","Mail"); } }
```

```java
import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.sendAs(); } }
```

```java
import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.sendAs("abc@noreply.com",Services.serviceGetServiceId("Mail")); } }
```

```java
import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.certifiedSendAs("abc@noreply.com","Mail"); } }
```

```java
import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.certifiedSendAs("abc@noreply.com",Services.serviceGetServiceId("Mail")); } }
```

```java
import java.util.StringTokenizer; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); mymessage.addStringAttachment("<?xml version=\"1.0\" ?><test><command>Hello</command></test>", "myxml.xml"); String attachments_str = mymessage.getStringAttachmentFileNames(); OConsole.oprint("\nAttachment File names for email are : " + attachments_str); attachments_str = mymessage.getStringAttachmentFileNames(); StringTokenizer tokenizer = new StringTokenizer(attachments_str ,";", false); while(tokenizer.hasMoreTokens()){ String file_name = tokenizer.nextToken(); OConsole.oprint("\nContents of Attachment File: " + file_name + ", are : " + mymessage.getStringAttachmentContent(file_name)); } mymessage.send("Mail"); } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.Services; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { try{ EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.setPartialSend(); mymessage.send(Services.serviceGetServiceId("Mail")); }catch (OException e){ OConsole.oprint("Exception Occured: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.Services; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { try{ EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addCC("def@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.addAttachments("/Documents/Settlements Desktop/SD Doc 24479-1 (pdf)", 1, "c:/temp"); //DIR Node attachment mymessage.addAttachments("c:/temp/olfdoc5.pdf", 0, null); //File System attachment mymessage.setPartialSend(); OConsole.oprint("Partial Send flag set to: " + mymessage.getPartialSend()); mymessage.send(Services.serviceGetServiceId("Mail")); }catch (OException e){ OConsole.oprint("Exception Occured: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.enums.EMAIL_MESSAGE_TYPE; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { EmailMessage mymessage = EmailMessage.create(); mymessage.addRecipients("acb@gmail.com"); mymessage.addSubject("Hello Testing the Mail Service"); mymessage.addBodyText("Testing 123", EMAIL_MESSAGE_TYPE.EMAIL_MESSAGE_TYPE_PLAIN_TEXT); mymessage.send("Mail"); EmailMessage.EmailMessage_Destroy(mymessage); } }
```

```java
import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.EmailMessage; import com.olf.openjvs.Table; import com.olf.openjvs.IContainerContext; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); argt.viewTable(); Table smtp_props = argt.getTable("mail_server_properties", 1); Table emailHandletbl = argt.getTable("emailHandle", 1); EmailMessage emailMessage = EmailMessage.createFromTable(emailHandletbl); OConsole.oprint("\nSender: " + emailMessage.getSender()); OConsole.oprint("\nSubject: " + emailMessage.getSubject()); OConsole.oprint("\nRecipients (To): " + emailMessage.getRecipients()); OConsole.oprint("\nRecipients (CC): " + emailMessage.getCC()); OConsole.oprint("\nRecipients (BCC): " + emailMessage.getBCC()); } }
```

## Provenance

Embedded pages: `EmailMessage.html`, `EmailMessage_1.html`
