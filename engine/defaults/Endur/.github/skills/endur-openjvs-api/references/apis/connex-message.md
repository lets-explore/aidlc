# ConnexMessage

**Package:** `com.olf.openjvs.connexjms`  
**Kind:** class  
**Declaration:** `public class ConnexMessage extends java.lang.Object`

Class containing methods to aid in performing operations on JMS Messages transferred across connex engines

## Constructors

### `ConnexMessage`

```java
public ConnexMessage()
```

No description documented.

## Methods

### `setProperty`

```java
public static OLF_RETURN_CODE setProperty(java.lang.String propName, int propValue) throws OException
```

sets the specified value for a non-header int property on the jms message. This can affect push and response messages. Calling this method will indicate to the Connex Engine to provide a message property, so that a Gateway can set the value on the final message object. PREREQUISITES: Can be called only under connex engine process MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- propName - A non-header Property name on jms Message
- propValue - Property value

**Returns:** Returns OLF_RETURN_SUCCEED if property was successfully set, false if not

**Throws**
- OException - OException thrown if not invoked in the context of a connex engine

**AvsFunction:** ConnexCMS_SetMsgIntProperty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `setProperty`

```java
public static OLF_RETURN_CODE setProperty(java.lang.String propName, boolean propValue) throws OException
```

sets the specified value for a non-header boolean property on the jms message. This can affect push and response messages. Calling this method will indicate to the Connex Engine to provide a message property, so that a Gateway can set the value on the final message object. PREREQUISITES: Can be called only under connex engine process MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Parameters**
- propName - A non-header Property name on jms Message
- propValue - Property value

**Returns:** Returns OLF_RETURN_SUCCEED if property was successfully set, false if not

**Throws**
- OException - OException thrown if not invoked in the context of a connex engine

**AvsFunction:** ConnexCMS_SetMsgBooleanProperty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `setProperty`

```java
public static OLF_RETURN_CODE setProperty(java.lang.String propName, java.lang.String propValue) throws OException
```

sets the specified value for a non-header String property on the jms message. This can affect push and response messages. Calling this method will indicate to the Connex Engine to provide a message property, so that a Gateway can set the value on the final message object. MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Parameters**
- propName - A non-header Property name on jms Message
- propValue - Property value

**Returns:** Returns OLF_RETURN_SUCCEED if property was successfully set, false if not

**Throws**
- OException - OException thrown if not invoked in the context of a connex engine

**AvsFunction:** ConnexCMS_SetMsgStrProperty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `setProperty`

```java
public static OLF_RETURN_CODE setProperty(java.lang.String propName, double propValue) throws OException
```

sets the specified value for a non-header double property on the jms message. This can affect push and response messages. Calling this method will indicate to the Connex Engine to provide a message property, so that a Gateway can set the value on the final message object. PREREQUISITES: Can be called only under connex engine process MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Parameters**
- propName - A non-header Property name on jms Message
- propValue - Property value

**Returns:** Returns OLF_RETURN_SUCCEED if property was successfully set, false if not

**Throws**
- OException - OException thrown if not invoked in the context of a connex engine

**AvsFunction:** ConnexCMS_SetMsgDblProperty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `getPropertyBoolean`

```java
public static boolean getPropertyBoolean(java.lang.String propName) throws OException
```

Returns the value for a Boolean property set on the received external request jms message. This property and value may have been provided by an external messaging protocol (e.g. JMS) that has been facilitated through the use of a Connex Gateway. MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Parameters**
- propName - A non-header Property name on jms Message

**Returns:** Returns boolean true or false on success

**Throws**
- OException - OException thrown if 1) No JMS Message found 2) Not invoked in the context of a connex engine 3) Property does not exist

**AvsFunction:** ConnexCMS_GetBoolProperty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `getPropertyInt`

```java
public static int getPropertyInt(java.lang.String propName) throws OException
```

Returns the value for an Integer property set on the received external request jms message. This property and value may have been provided by an external messaging protocol (e.g. JMS) that has been facilitated through the use of a Connex Gateway. MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Parameters**
- propName - A non-header Property name on jms Message

**Returns:** Returns integer value on success

**Throws**
- OException - OException thrown if 1) No JMS Message found 2) Not invoked in the context of a connex engine 3) Property does not exist

**AvsFunction:** ConnexCMS_GetIntProperty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `getPropertyString`

```java
public static java.lang.String getPropertyString(java.lang.String propName) throws OException
```

Returns the value for a String property set on the received external request jms message. This property and value may have been provided by an external messaging protocol (e.g. JMS) that has been facilitated through the use of a Connex Gateway. MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Parameters**
- propName - A non-header Property name on jms Message

**Returns:** Returns string value on success

**Throws**
- OException - OException thrown if 1) No JMS Message found 2) Not invoked in the context of a connex engine 3) Property does not exist

**AvsFunction:** ConnexCMS_GetStrProperty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `getPropertyDouble`

```java
public static double getPropertyDouble(java.lang.String propName) throws OException
```

Returns the value for a Double property set on the received external request jms message. This property and value may have been provided by an external messaging protocol (e.g. JMS) that has been facilitated through the use of a Connex Gateway. MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Parameters**
- propName - A non-header Property name on jms Message

**Returns:** Returns double value on success

**Throws**
- OException - OException thrown if 1) No JMS Message found 2) Not invoked in the context of a connex engine 3) Property does not exist

**AvsFunction:** ConnexCMS_GetDblProperty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `setExpiration`

```java
public static OLF_RETURN_CODE setExpiration(long propValue) throws OException
```

Set the specified value as JMSExpiration on the outgoing jms message. This can affect push and response messages as calling this method will indicate to the Connex Engine to provide expiration, so that the Gateway will set the value on the final message object. The message producer's default time to live is unlimited; the message never expires. MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Parameters**
- propValue - Total Expiration Time for jms message in number of milliseconds since 1 January 1970

**Returns:** Returns OLF_RETURN_SUCCEED if property was successfully set, false if not

**Throws**
- OException - OException thrown if not invoked in the context of a connex engine

**AvsFunction:** ConnexCMS_SetMsgExpiration

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `getExpiration`

```java
public static long getExpiration() throws OException
```

Returns the JMSExpiration set on the received external request jms message MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Returns:** Returns 0 indicating there is no expiration Returns (Number of milliseconds since 1 January 1970) on success

**Throws**
- OException - OException thrown if 1) No JMS Message found 2) Not invoked in the context of a connex engine

**AvsFunction:** ConnexCMS_GetExpiration

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `getID`

```java
public static java.lang.String getID() throws OException
```

Returns the JMSMessageID set on the received external request jms message. This message id will be an id that may have been provided by an external messaging protocol (e.g. JMS) that has been facilitated through the use of a Connex Gateway or will default to the previously available Request ID or Job ID. MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Returns:** Returns a String value for CorrelationID on success Returns NULL on failure

**Throws**
- OException - OException thrown if 1) No JMS Message found 2) Not invoked in the context of a connex engine

**AvsFunction:** ConnexCMS_GetMessageID

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `getCorrelationID`

```java
public static java.lang.String getCorrelationID() throws OException
```

Returns the JMSCorrelationID set on the received external request jms message. This id will be an id that may have been provided by an external messaging protocol (e.g. JMS) that has been facilitated through the use of a Connex Gateway or will default to the previously available Request ID or Job ID. MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Returns:** Returns a String value for CorrelationID on success Returns NULL on failure

**Throws**
- OException - OException thrown if 1) No JMS Message found 2) Not invoked in the context of a connex engine

**AvsFunction:** ConnexCMS_GetCorrelationID

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `setCorrelationID`

```java
public static OLF_RETURN_CODE setCorrelationID(java.lang.String propValue) throws OException
```

Set the specified id as JMSCorrelationID on the outgoing jms message. This can affect push and response messages. Calling this method will indicate to the Connex Engine to provide a correlation ID, so that a Gateway can set the value on the final message object. MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Parameters**
- propValue - A value to be set for JMSCorrelationID

**Returns:** Returns OLF_RETURN_SUCCEED if property was successfully set, false if not

**Throws**
- OException - OException thrown if not invoked in the context of a connex engine

**AvsFunction:** ConnexCMS_SetMsgCorrId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `getMsgType`

```java
public static java.lang.String getMsgType() throws OException
```

No description documented.

**Throws**
- OException

### `setMsgType`

```java
public static OLF_RETURN_CODE setMsgType(java.lang.String propValue) throws OException
```

Set the specified value as JMSType on the outgoing jms message. This can affect push and response messages. Calling this method will indicate to the Connex Engine to provide a message type, so that a Gateway can set the value on the final message object. MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Parameters**
- propValue - Value to set as JMSType

**Returns:** Returns OLF_RETURN_SUCCEED if property was successfully set, false if not

**Throws**
- OException - OException thrown if not invoked in the context of a connex engine

**AvsFunction:** ConnexCMS_SetMsgType

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `getTimeStamp`

```java
public static long getTimeStamp() throws OException
```

Returns the JMSTimeStamp set on the received external request jms message. This message timestamp will be a timestamp that may have been provided by an external messaging protocol (e.g. JMS) that has been facilitated through the use of a Connex Gateway. MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Returns:** Returns long value (Number of milliseconds since 1 January 1970) on success Returns 0 indicating there is no timestamp

**Throws**
- OException - OException thrown if 1) No JMS Message found 2) Not invoked in the context of a connex engine

**AvsFunction:** ConnexCMS_GetTimeStamp

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `getPriority`

```java
public static int getPriority() throws OException
```

Returns the JMSPriority set on the received external request jms message. MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Returns:** Returns integer value (0 through 9 for JMSPriority) Returns -1 on failure

**Throws**
- OException - OException thrown if 1) No JMS Message found 2) Not invoked in the context of a connex engine

**AvsFunction:** ConnexCMS_GetPriority

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `setPriority`

```java
public static OLF_RETURN_CODE setPriority(int priorVal) throws OException
```

Set the specified value as JMSPriority(0 through 9) on the outgoing jms message. This can affect push and response messages. Calling this method will indicate to the Connex Engine to provide a priority (0 thru 9 for JMS), so that a Gateway can set the value on the final message object. The message producer's default priority is 4. MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Parameters**
- priorVal - Priority value from 0 till 9

**Returns:** Returns OLF_RETURN_SUCCEED if property was successfully set, false if not

**Throws**
- OException - OException thrown if not invoked in the context of a connex engine

**AvsFunction:** ConnexCMS_SetMsgPriority

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `isPersistent`

```java
public static boolean isPersistent() throws OException
```

Returns the JMSDeliveryMode set on the received external request jms message. MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Returns:** Returns true if persistent and false if non-persistent

**Throws**
- OException - OException thrown if 1) No JMS Message found 2) Not invoked in the context of a connex engine

**AvsFunction:** ConnexCMS_GetDeliveryMode

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `setPersistent`

```java
public static OLF_RETURN_CODE setPersistent(boolean delivMode) throws OException
```

Set JMSDeliveryMode(message persistence) on the outgoing jms message. This can affect push and response messages as calling this method will indicate to the Connex Engine to indicate persistence should be utilized, so that the Gateway will set the value on the final message object. The message producer's default delivery mode is NON-PERSISTENT. MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Parameters**
- delivMode - Value for JMSDeliveryMode to be set

**Returns:** Returns OLF_RETURN_SUCCEED if property was successfully set, false if not

**Throws**
- OException - OException thrown if not invoked in the context of a connex engine

**AvsFunction:** ConnexCMS_SetMsgPersistent

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `getPropertyString`

```java
public static java.lang.String getPropertyString( CX_STR_PROPERTY cbr) throws OException
```

Returns the value for a Connex specific String property set on the received external request jms message. This property and value may have been provided by an external messaging protocol (e.g. JMS) that has been facilitated through the use of a Connex Gateway. MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Parameters**
- cbr - An Enum field of type CX_STR_PROPERTY

**Returns:** Returns string value on success

**Throws**
- OException - OException thrown if 1) No JMS Message found 2) Not invoked in the context of a connex engine 3) Property does not exist

**AvsFunction:** ConnexCMS_GetCXStrProperty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `setProperty`

```java
public static OLF_RETURN_CODE setProperty( CX_STR_PROPERTY cbr, java.lang.String propValue) throws OException
```

sets the specified value for a non-header connex string property on the jms message. This can affect push and response messages. Calling this method will indicate to the Connex Engine to provide a message property, so that a Gateway can set the value on the final message object. MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Parameters**
- cbr - A non-header Property name on jms Message
- propValue - Property Value

**Returns:** Returns OLF_RETURN_SUCCEED if property was successfully set, false if not

**Throws**
- OException - OException thrown if not invoked in the context of a connex engine

**AvsFunction:** ConnexCMS_SetCXMsgStrProperty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `getPropertyInt`

```java
public static int getPropertyInt( CX_INT_PROPERTY cbr) throws OException
```

Returns the value for a Connex specific Integer property set on the received external request jms message. This property and value may have been provided by an external messaging protocol (e.g. JMS) that has been facilitated through the use of a Connex Gateway. MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Parameters**
- cbr - An Enum field of type CX_INT_PROPERTY

**Returns:** Returns integer value on success

**Throws**
- OException - OException thrown if 1) No JMS Message found 2) Not invoked in the context of a connex engine 3) Property does not exist

**AvsFunction:** ConnexCMS_GetCXIntProperty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `setProperty`

```java
public static OLF_RETURN_CODE setProperty( CX_INT_PROPERTY cbr, int propValue) throws OException
```

sets the specified value for a non-header connex int property on the jms message. This can affect push and response messages. Calling this method will indicate to the Connex Engine to provide a message property, so that a Gateway can set the value on the final message object. MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Parameters**
- cbr - A non-header Property name on jms Message
- propValue - Property Value

**Returns:** Returns OLF_RETURN_SUCCEED if property was successfully set, false if not

**Throws**
- OException - OException thrown if not invoked in the context of a connex engine

**AvsFunction:** ConnexCMS_SetCXMsgIntProperty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `getPropertyBoolean`

```java
public static boolean getPropertyBoolean( CX_BOOL_PROPERTY cbr) throws OException
```

Returns the value for a Connex specific Boolean property set on the received external request jms message. This property and value may have been provided by an external messaging protocol (e.g. JMS) that has been facilitated through the use of a Connex Gateway. MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Parameters**
- cbr - An Enum field of type CX_BOOL_PROPERTY

**Returns:** Returns boolean true or false on success

**Throws**
- OException - OException thrown if 1) No JMS Message found 2) Not invoked in the context of a connex engine 3) Property does not exist

**AvsFunction:** ConnexCMS_GetCXBoolProperty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `setProperty`

```java
public static OLF_RETURN_CODE setProperty( CX_BOOL_PROPERTY cbr, boolean propValue) throws OException
```

sets the specified value for a non-header connex boolean property on the jms message. This can affect push and response messages. Calling this method will indicate to the Connex Engine to provide a message property, so that a Gateway can set the value on the final message object. MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Parameters**
- cbr - A non-header Property name on jms Message
- propValue - Property Value

**Returns:** Returns OLF_RETURN_SUCCEED if property was successfully set, false if not

**Throws**
- OException - OException thrown if not invoked in the context of a connex engine

**AvsFunction:** ConnexCMS_SetCXMsgBooleanProperty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `propertyExists`

```java
public static boolean propertyExists(java.lang.String propName) throws OException
```

Returns true if the specified property is found on the received external request jms message MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Parameters**
- propName - A non-header Property name on jms Message

**Returns:** Returns true if property exists, false if not

**Throws**
- OException - OException thrown if 1) No JMS Message found 2) Not invoked in the context of a connex engine

**AvsFunction:** ConnexCMS_PropertyExists

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `getPropertyFloat`

```java
public static float getPropertyFloat(java.lang.String propName) throws OException
```

Returns the value for a FLoat property set on the received external request jms message. This property and value may have been provided by an external messaging protocol (e.g. JMS) that has been facilitated through the use of a Connex Gateway. MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Parameters**
- propName - A non-header Property name on jms Message

**Returns:** Returns float value on success

**Throws**
- OException - OException thrown if 1) No JMS Message found 2) Not invoked in the context of a connex engine 3) Property does not exist

**AvsFunction:** ConnexCMS_GetFloatProperty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `setProperty`

```java
public static OLF_RETURN_CODE setProperty(java.lang.String propName, float propValue) throws OException
```

sets the specified value for a non-header float property on the jms message. This can affect push and response messages. Calling this method will indicate to the Connex Engine to provide a message property, so that a Gateway can set the value on the final message object. MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Parameters**
- propName - A non-header Property name on jms Message
- propValue - Property Value

**Returns:** Returns OLF_RETURN_SUCCEED if property was successfully set, false if not

**Throws**
- OException - OException thrown if not invoked in the context of a connex engine

**AvsFunction:** ConnexCMS_SetMsgFloatProperty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `getPropertyLong`

```java
public static long getPropertyLong(java.lang.String propName) throws OException
```

Returns the value for a Long property set on the received external request jms message. This property and value may have been provided by an external messaging protocol (e.g. JMS) that has been facilitated through the use of a Connex Gateway. MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Parameters**
- propName - A non-header Property name on jms Message

**Returns:** Returns long value on success

**Throws**
- OException - OException thrown if 1) No JMS Message found 2) Not invoked in the context of a connex engine 3) Property does not exist

**AvsFunction:** ConnexCMS_GetLongProperty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `setProperty`

```java
public static OLF_RETURN_CODE setProperty(java.lang.String propName, long propValue) throws OException
```

sets the specified value for a non-header long property on the jms message. This can affect push and response messages. Calling this method will indicate to the Connex Engine to provide a message property, so that a Gateway can set the value on the final message object. MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Parameters**
- propName - A non-header Property name on jms Message
- propValue - Property Value

**Returns:** Returns OLF_RETURN_SUCCEED if property was successfully set, false if not

**Throws**
- OException - OException thrown if not invoked in the context of a connex engine

**AvsFunction:** ConnexCMS_SetMsgLongProperty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

### `getPropertyNames`

```java
public static Table getPropertyNames() throws OException
```

Returns a list of the received external request jms message's non-header property names MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Should be invoked within connex engine process

**Returns:** On Success a valid OLF Table is returned consisting of a single column of non-header property names

**Throws**
- OException - OException thrown if 1) No JMS Message found 2) Not invoked in the context of a connex engine

**AvsFunction:** ConnexCMS_GetPropertyNames

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.connexjms.ConnexMessage; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Following function calls work in the context of a connex engine // Get the values for custom user properties that were set on the incoming jms message boolean retValB = ConnexMessage.getPropertyBoolean("boolpropertyname"); int retValI = ConnexMessage.getPropertyInt("intpropertyname"); String retValS = ConnexMessage.getPropertyString("stringpropertyname"); double retVald = ConnexMessage.getPropertyDouble("doublepropertyname"); float retValF = ConnexMessage.getPropertyFloat("floatpropertyname"); long retValL = ConnexMessage.getPropertyLong("longpropertyname"); // Get the values of connex specific properties that were set on the incoming jms message retValS = ConnexMessage.getPropertyString(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME); retValI = ConnexMessage.getPropertyInt(CX_INT_PROPERTY.REQUEST_MESSAGE_FIELD_DATA_TYPE); retValB = ConnexMessage.getPropertyBoolean(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_COMPACTION); boolean propExists = ConnexMessage.propertyExists("CXReqDataType"); Table retTblPropNames = ConnexMessage.getPropertyNames(); retTblPropNames.destroy(); // Get the values of jms header properties that were set on the incoming message retValL = ConnexMessage.getExpiration(); retValS = ConnexMessage.getID(); retValS = ConnexMessage.getCorrelationID(); retValS = ConnexMessage.getMsgType(); retValL = ConnexMessage.getTimeStamp(); retValI = ConnexMessage.getPriority(); retValB = ConnexMessage.isPersistent(); // Set the values for custom user properties on the outgoing jms message ConnexMessage.setProperty("myint", 20); ConnexMessage.setProperty("myboolean", false); ConnexMessage.setProperty("mystring", "myvalue"); ConnexMessage.setProperty("mydouble", 3.14159265); ConnexMessage.setProperty("mylong", 1243124L); ConnexMessage.setProperty("myfloat", 3.141f); // Set the values for connex specific properties on the outgoing jms message ConnexMessage.setProperty(CX_STR_PROPERTY.REQUEST_MESSAGE_FIELD_SENDER_NAME, "senderName123"); ConnexMessage.setProperty(CX_INT_PROPERTY.REQUEST_MESSAGE_TYPE, 4); ConnexMessage.setProperty(CX_BOOL_PROPERTY.REQUEST_MESSAGE_FIELD_ENCRYPTION, false); // Set the values for header properties on the outgoing jms message ConnexMessage.setExpiration(System.currentTimeMillis() + 30000); // 30 seconds ConnexMessage.setCorrelationID("mycorrelationid"); ConnexMessage.setMsgType("myjmstype"); ConnexMessage.setPriority(4); ConnexMessage.setPersistent(true); }catch (OException e) { OConsole.oprint (e.getMessage()); Util.exitFail(); } } }
```

## Provenance

Embedded pages: `ConnexMessage.html`, `ConnexMessage_1.html`
