# PartyGroup

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class PartyGroup extends OIntPtr implements java.lang.AutoCloseable`

A class used to Retrieve/Update Party Group information.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static PartyGroup wrapCPtr(long cPtr, boolean ownPtr)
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

### `copy`

```java
public PartyGroup copy() throws OException
```

Creates a copy of the Party Group PREREQUISITES: The Party Group should have been loaded/created. MINIMUM_SYSTEM_VERSION: V102

**Returns:** Returns a copy of the Party Group

**Throws**
- OException - When the system runs out of memory.

**AvsFunction:** PARTY_GROUP_REC_Copy

**Example:** package com.olf.examples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyGroupExampleRetrieve implements IScript { public void execute(IContainerContext context) throws OException { PartyGroup partyGroup = null; PartyGroup partyGroupCopy = null; PartyGroup partyGroupDb = null; try { // Retrieve the Party Group from the DB partyGroup = PartyGroup.retrieve(20788); partyGroupCopy = partyGroup.copy(); if (partyGroup.getId() != partyGroupCopy.getId()) { throw new OException("Group ID's do not match."); } if (partyGroup.getVersionNum() != partyGroupCopy.getVersionNum()) { throw new OException("Version Numbers do not match."); } if (partyGroup.getIntExtType() != partyGroupCopy.getIntExtType()) { throw new OException("Int/Ext Types do not match."); } if (!partyGroup.getShortName().equals(partyGroupCopy.getShortName())) { throw new OException("Short Names do not match."); } if (!partyGroup.getDescription().equals(partyGroupCopy.getDescription())) { throw new OException("Short Names do not match."); } INT_EXT_TYPE intExtType = (partyGroupCopy.getIntExtType() == INT_EXT_TYPE.EXTERNAL_PARTY ? INT_EXT_TYPE.INTERNAL_PARTY : INT_EXT_TYPE.EXTERNAL_PARTY); try { partyGroupCopy.setIntExtType(intExtType); } catch (OException ex) { // This is a known exception OConsole.print("Error changing Int/Ext Type: " + ex.getMessage() + "\n"); } partyGroupCopy.clearGroupId(); // These should not throw exceptions as we cleared the Group ID (i.e. - it's a new Party Group) String newName = "PartyGroup3"; partyGroupCopy.setIntExtType(intExtType); partyGroupCopy.setShortName(newName); partyGroupCopy.setDescription("This is Party Group 3"); // Save the changes to the Database partyGroupCopy.save(); partyGroupDb = PartyGroup.retrieve(newName); if (partyGroupCopy.equals(partyGroupDb) == 0) { throw new OException("The Party Groups are not equal"); } int comparisonValue = partyGroup.compareTo(partyGroupCopy); OConsole.print("The comparison value is: " + comparisonValue + "\n"); // Delete from the Database partyGroupDb.delete(); } catch (OException ex) { OConsole.print("Errors with Party Groups Example:\n\n" + ex.getMessage() + "\n"); } finally { if (partyGroup != null) PartyGroup.destroy(partyGroup); if (partyGroupCopy != null) PartyGroup.destroy(partyGroupCopy); if (partyGroupDb != null) PartyGroup.destroy(partyGroupDb); } } }

### `getId`

```java
public int getId() throws OException
```

Retrieves the Party Group Id MINIMUM_SYSTEM_VERSION: V102

**Returns:** The Party Group ID

**Throws**
- OException

**AvsFunction:** PARTY_GROUP_REC_GetId

**Example:** package com.olf.examples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyGroupExampleRetrieve implements IScript { public void execute(IContainerContext context) throws OException { PartyGroup partyGroup = null; PartyGroup partyGroupCopy = null; PartyGroup partyGroupDb = null; try { // Retrieve the Party Group from the DB partyGroup = PartyGroup.retrieve(20788); partyGroupCopy = partyGroup.copy(); if (partyGroup.getId() != partyGroupCopy.getId()) { throw new OException("Group ID's do not match."); } if (partyGroup.getVersionNum() != partyGroupCopy.getVersionNum()) { throw new OException("Version Numbers do not match."); } if (partyGroup.getIntExtType() != partyGroupCopy.getIntExtType()) { throw new OException("Int/Ext Types do not match."); } if (!partyGroup.getShortName().equals(partyGroupCopy.getShortName())) { throw new OException("Short Names do not match."); } if (!partyGroup.getDescription().equals(partyGroupCopy.getDescription())) { throw new OException("Short Names do not match."); } INT_EXT_TYPE intExtType = (partyGroupCopy.getIntExtType() == INT_EXT_TYPE.EXTERNAL_PARTY ? INT_EXT_TYPE.INTERNAL_PARTY : INT_EXT_TYPE.EXTERNAL_PARTY); try { partyGroupCopy.setIntExtType(intExtType); } catch (OException ex) { // This is a known exception OConsole.print("Error changing Int/Ext Type: " + ex.getMessage() + "\n"); } partyGroupCopy.clearGroupId(); // These should not throw exceptions as we cleared the Group ID (i.e. - it's a new Party Group) String newName = "PartyGroup3"; partyGroupCopy.setIntExtType(intExtType); partyGroupCopy.setShortName(newName); partyGroupCopy.setDescription("This is Party Group 3"); // Save the changes to the Database partyGroupCopy.save(); partyGroupDb = PartyGroup.retrieve(newName); if (partyGroupCopy.equals(partyGroupDb) == 0) { throw new OException("The Party Groups are not equal"); } int comparisonValue = partyGroup.compareTo(partyGroupCopy); OConsole.print("The comparison value is: " + comparisonValue + "\n"); // Delete from the Database partyGroupDb.delete(); } catch (OException ex) { OConsole.print("Errors with Party Groups Example:\n\n" + ex.getMessage() + "\n"); } finally { if (partyGroup != null) PartyGroup.destroy(partyGroup); if (partyGroupCopy != null) PartyGroup.destroy(partyGroupCopy); if (partyGroupDb != null) PartyGroup.destroy(partyGroupDb); } } }

### `getVersionNum`

```java
public int getVersionNum() throws OException
```

Retrieves the Party Group Version Number MINIMUM_SYSTEM_VERSION: V102

**Returns:** The Party Group Version Number

**Throws**
- OException

**AvsFunction:** PARTY_GROUP_REC_GetVersionNum

**Example:** package com.olf.examples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyGroupExampleRetrieve implements IScript { public void execute(IContainerContext context) throws OException { PartyGroup partyGroup = null; PartyGroup partyGroupCopy = null; PartyGroup partyGroupDb = null; try { // Retrieve the Party Group from the DB partyGroup = PartyGroup.retrieve(20788); partyGroupCopy = partyGroup.copy(); if (partyGroup.getId() != partyGroupCopy.getId()) { throw new OException("Group ID's do not match."); } if (partyGroup.getVersionNum() != partyGroupCopy.getVersionNum()) { throw new OException("Version Numbers do not match."); } if (partyGroup.getIntExtType() != partyGroupCopy.getIntExtType()) { throw new OException("Int/Ext Types do not match."); } if (!partyGroup.getShortName().equals(partyGroupCopy.getShortName())) { throw new OException("Short Names do not match."); } if (!partyGroup.getDescription().equals(partyGroupCopy.getDescription())) { throw new OException("Short Names do not match."); } INT_EXT_TYPE intExtType = (partyGroupCopy.getIntExtType() == INT_EXT_TYPE.EXTERNAL_PARTY ? INT_EXT_TYPE.INTERNAL_PARTY : INT_EXT_TYPE.EXTERNAL_PARTY); try { partyGroupCopy.setIntExtType(intExtType); } catch (OException ex) { // This is a known exception OConsole.print("Error changing Int/Ext Type: " + ex.getMessage() + "\n"); } partyGroupCopy.clearGroupId(); // These should not throw exceptions as we cleared the Group ID (i.e. - it's a new Party Group) String newName = "PartyGroup3"; partyGroupCopy.setIntExtType(intExtType); partyGroupCopy.setShortName(newName); partyGroupCopy.setDescription("This is Party Group 3"); // Save the changes to the Database partyGroupCopy.save(); partyGroupDb = PartyGroup.retrieve(newName); if (partyGroupCopy.equals(partyGroupDb) == 0) { throw new OException("The Party Groups are not equal"); } int comparisonValue = partyGroup.compareTo(partyGroupCopy); OConsole.print("The comparison value is: " + comparisonValue + "\n"); // Delete from the Database partyGroupDb.delete(); } catch (OException ex) { OConsole.print("Errors with Party Groups Example:\n\n" + ex.getMessage() + "\n"); } finally { if (partyGroup != null) PartyGroup.destroy(partyGroup); if (partyGroupCopy != null) PartyGroup.destroy(partyGroupCopy); if (partyGroupDb != null) PartyGroup.destroy(partyGroupDb); } } }

### `getIntExtType`

```java
public INT_EXT_TYPE getIntExtType() throws OException
```

Retrieves the Party Group Int/Ext Type MINIMUM_SYSTEM_VERSION: V102

**Returns:** The Party Group Int/Ext Type

**Throws**
- OException

**AvsFunction:** PARTY_GROUP_REC_GetIntExtType

**Example:** package com.olf.examples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyGroupExampleRetrieve implements IScript { public void execute(IContainerContext context) throws OException { PartyGroup partyGroup = null; PartyGroup partyGroupCopy = null; PartyGroup partyGroupDb = null; try { // Retrieve the Party Group from the DB partyGroup = PartyGroup.retrieve(20788); partyGroupCopy = partyGroup.copy(); if (partyGroup.getId() != partyGroupCopy.getId()) { throw new OException("Group ID's do not match."); } if (partyGroup.getVersionNum() != partyGroupCopy.getVersionNum()) { throw new OException("Version Numbers do not match."); } if (partyGroup.getIntExtType() != partyGroupCopy.getIntExtType()) { throw new OException("Int/Ext Types do not match."); } if (!partyGroup.getShortName().equals(partyGroupCopy.getShortName())) { throw new OException("Short Names do not match."); } if (!partyGroup.getDescription().equals(partyGroupCopy.getDescription())) { throw new OException("Short Names do not match."); } INT_EXT_TYPE intExtType = (partyGroupCopy.getIntExtType() == INT_EXT_TYPE.EXTERNAL_PARTY ? INT_EXT_TYPE.INTERNAL_PARTY : INT_EXT_TYPE.EXTERNAL_PARTY); try { partyGroupCopy.setIntExtType(intExtType); } catch (OException ex) { // This is a known exception OConsole.print("Error changing Int/Ext Type: " + ex.getMessage() + "\n"); } partyGroupCopy.clearGroupId(); // These should not throw exceptions as we cleared the Group ID (i.e. - it's a new Party Group) String newName = "PartyGroup3"; partyGroupCopy.setIntExtType(intExtType); partyGroupCopy.setShortName(newName); partyGroupCopy.setDescription("This is Party Group 3"); // Save the changes to the Database partyGroupCopy.save(); partyGroupDb = PartyGroup.retrieve(newName); if (partyGroupCopy.equals(partyGroupDb) == 0) { throw new OException("The Party Groups are not equal"); } int comparisonValue = partyGroup.compareTo(partyGroupCopy); OConsole.print("The comparison value is: " + comparisonValue + "\n"); // Delete from the Database partyGroupDb.delete(); } catch (OException ex) { OConsole.print("Errors with Party Groups Example:\n\n" + ex.getMessage() + "\n"); } finally { if (partyGroup != null) PartyGroup.destroy(partyGroup); if (partyGroupCopy != null) PartyGroup.destroy(partyGroupCopy); if (partyGroupDb != null) PartyGroup.destroy(partyGroupDb); } } }

### `getShortName`

```java
public java.lang.String getShortName() throws OException
```

Retrieves the Party Group Short Name MINIMUM_SYSTEM_VERSION: V102

**Returns:** The Party Group Short Name

**Throws**
- OException

**AvsFunction:** PARTY_GROUP_REC_GetShortName

**Example:** package com.olf.examples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyGroupExampleRetrieve implements IScript { public void execute(IContainerContext context) throws OException { PartyGroup partyGroup = null; PartyGroup partyGroupCopy = null; PartyGroup partyGroupDb = null; try { // Retrieve the Party Group from the DB partyGroup = PartyGroup.retrieve(20788); partyGroupCopy = partyGroup.copy(); if (partyGroup.getId() != partyGroupCopy.getId()) { throw new OException("Group ID's do not match."); } if (partyGroup.getVersionNum() != partyGroupCopy.getVersionNum()) { throw new OException("Version Numbers do not match."); } if (partyGroup.getIntExtType() != partyGroupCopy.getIntExtType()) { throw new OException("Int/Ext Types do not match."); } if (!partyGroup.getShortName().equals(partyGroupCopy.getShortName())) { throw new OException("Short Names do not match."); } if (!partyGroup.getDescription().equals(partyGroupCopy.getDescription())) { throw new OException("Short Names do not match."); } INT_EXT_TYPE intExtType = (partyGroupCopy.getIntExtType() == INT_EXT_TYPE.EXTERNAL_PARTY ? INT_EXT_TYPE.INTERNAL_PARTY : INT_EXT_TYPE.EXTERNAL_PARTY); try { partyGroupCopy.setIntExtType(intExtType); } catch (OException ex) { // This is a known exception OConsole.print("Error changing Int/Ext Type: " + ex.getMessage() + "\n"); } partyGroupCopy.clearGroupId(); // These should not throw exceptions as we cleared the Group ID (i.e. - it's a new Party Group) String newName = "PartyGroup3"; partyGroupCopy.setIntExtType(intExtType); partyGroupCopy.setShortName(newName); partyGroupCopy.setDescription("This is Party Group 3"); // Save the changes to the Database partyGroupCopy.save(); partyGroupDb = PartyGroup.retrieve(newName); if (partyGroupCopy.equals(partyGroupDb) == 0) { throw new OException("The Party Groups are not equal"); } int comparisonValue = partyGroup.compareTo(partyGroupCopy); OConsole.print("The comparison value is: " + comparisonValue + "\n"); // Delete from the Database partyGroupDb.delete(); } catch (OException ex) { OConsole.print("Errors with Party Groups Example:\n\n" + ex.getMessage() + "\n"); } finally { if (partyGroup != null) PartyGroup.destroy(partyGroup); if (partyGroupCopy != null) PartyGroup.destroy(partyGroupCopy); if (partyGroupDb != null) PartyGroup.destroy(partyGroupDb); } } }

### `getDescription`

```java
public java.lang.String getDescription() throws OException
```

Retrieves the Party Group Description MINIMUM_SYSTEM_VERSION: V102

**Returns:** The Party Group Description

**Throws**
- OException

**AvsFunction:** PARTY_GROUP_REC_GetDescription

**Example:** package com.olf.examples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyGroupExampleRetrieve implements IScript { public void execute(IContainerContext context) throws OException { PartyGroup partyGroup = null; PartyGroup partyGroupCopy = null; PartyGroup partyGroupDb = null; try { // Retrieve the Party Group from the DB partyGroup = PartyGroup.retrieve(20788); partyGroupCopy = partyGroup.copy(); if (partyGroup.getId() != partyGroupCopy.getId()) { throw new OException("Group ID's do not match."); } if (partyGroup.getVersionNum() != partyGroupCopy.getVersionNum()) { throw new OException("Version Numbers do not match."); } if (partyGroup.getIntExtType() != partyGroupCopy.getIntExtType()) { throw new OException("Int/Ext Types do not match."); } if (!partyGroup.getShortName().equals(partyGroupCopy.getShortName())) { throw new OException("Short Names do not match."); } if (!partyGroup.getDescription().equals(partyGroupCopy.getDescription())) { throw new OException("Short Names do not match."); } INT_EXT_TYPE intExtType = (partyGroupCopy.getIntExtType() == INT_EXT_TYPE.EXTERNAL_PARTY ? INT_EXT_TYPE.INTERNAL_PARTY : INT_EXT_TYPE.EXTERNAL_PARTY); try { partyGroupCopy.setIntExtType(intExtType); } catch (OException ex) { // This is a known exception OConsole.print("Error changing Int/Ext Type: " + ex.getMessage() + "\n"); } partyGroupCopy.clearGroupId(); // These should not throw exceptions as we cleared the Group ID (i.e. - it's a new Party Group) String newName = "PartyGroup3"; partyGroupCopy.setIntExtType(intExtType); partyGroupCopy.setShortName(newName); partyGroupCopy.setDescription("This is Party Group 3"); // Save the changes to the Database partyGroupCopy.save(); partyGroupDb = PartyGroup.retrieve(newName); if (partyGroupCopy.equals(partyGroupDb) == 0) { throw new OException("The Party Groups are not equal"); } int comparisonValue = partyGroup.compareTo(partyGroupCopy); OConsole.print("The comparison value is: " + comparisonValue + "\n"); // Delete from the Database partyGroupDb.delete(); } catch (OException ex) { OConsole.print("Errors with Party Groups Example:\n\n" + ex.getMessage() + "\n"); } finally { if (partyGroup != null) PartyGroup.destroy(partyGroup); if (partyGroupCopy != null) PartyGroup.destroy(partyGroupCopy); if (partyGroupDb != null) PartyGroup.destroy(partyGroupDb); } } }

### `clearGroupId`

```java
public void clearGroupId() throws OException
```

Clears the Party Group Id. This can be used if trying to create a copy of an existing Party Group with slightly different attributes MINIMUM_SYSTEM_VERSION: V102

**Throws**
- OException

**AvsFunction:** PARTY_GROUP_REC_ClearGroupId

**Example:** package com.olf.examples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyGroupExampleRetrieve implements IScript { public void execute(IContainerContext context) throws OException { PartyGroup partyGroup = null; PartyGroup partyGroupCopy = null; PartyGroup partyGroupDb = null; try { // Retrieve the Party Group from the DB partyGroup = PartyGroup.retrieve(20788); partyGroupCopy = partyGroup.copy(); if (partyGroup.getId() != partyGroupCopy.getId()) { throw new OException("Group ID's do not match."); } if (partyGroup.getVersionNum() != partyGroupCopy.getVersionNum()) { throw new OException("Version Numbers do not match."); } if (partyGroup.getIntExtType() != partyGroupCopy.getIntExtType()) { throw new OException("Int/Ext Types do not match."); } if (!partyGroup.getShortName().equals(partyGroupCopy.getShortName())) { throw new OException("Short Names do not match."); } if (!partyGroup.getDescription().equals(partyGroupCopy.getDescription())) { throw new OException("Short Names do not match."); } INT_EXT_TYPE intExtType = (partyGroupCopy.getIntExtType() == INT_EXT_TYPE.EXTERNAL_PARTY ? INT_EXT_TYPE.INTERNAL_PARTY : INT_EXT_TYPE.EXTERNAL_PARTY); try { partyGroupCopy.setIntExtType(intExtType); } catch (OException ex) { // This is a known exception OConsole.print("Error changing Int/Ext Type: " + ex.getMessage() + "\n"); } partyGroupCopy.clearGroupId(); // These should not throw exceptions as we cleared the Group ID (i.e. - it's a new Party Group) String newName = "PartyGroup3"; partyGroupCopy.setIntExtType(intExtType); partyGroupCopy.setShortName(newName); partyGroupCopy.setDescription("This is Party Group 3"); // Save the changes to the Database partyGroupCopy.save(); partyGroupDb = PartyGroup.retrieve(newName); if (partyGroupCopy.equals(partyGroupDb) == 0) { throw new OException("The Party Groups are not equal"); } int comparisonValue = partyGroup.compareTo(partyGroupCopy); OConsole.print("The comparison value is: " + comparisonValue + "\n"); // Delete from the Database partyGroupDb.delete(); } catch (OException ex) { OConsole.print("Errors with Party Groups Example:\n\n" + ex.getMessage() + "\n"); } finally { if (partyGroup != null) PartyGroup.destroy(partyGroup); if (partyGroupCopy != null) PartyGroup.destroy(partyGroupCopy); if (partyGroupDb != null) PartyGroup.destroy(partyGroupDb); } } }

### `setIntExtType`

```java
public OLF_RETURN_CODE setIntExtType( INT_EXT_TYPE value) throws OException
```

Sets the Party Group Int/Ext Type MINIMUM_SYSTEM_VERSION: V102

**Parameters**
- value - The Int/Ext Type (Internal or External)

**Returns:** OLF_RETURN_SUCCEED on success, else failure.

**Throws**
- OException - If the current Party Group is saved to the database, it will throw an exception. This alleviates any potential downstream affects.

**AvsFunction:** PARTY_GROUP_REC_SetIntExtType

**Example:** package com.olf.examples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyGroupExampleNew implements IScript { public void execute(IContainerContext context) throws OException { PartyGroup partyGroup = null; try { // Instantiate a new Party Group partyGroup = PartyGroup.newPartyGroup(); // These should not throw exceptions (i.e. - it's a new Party Group) partyGroup.setIntExtType(INT_EXT_TYPE.EXTERNAL_PARTY); partyGroup.setShortName("PartyGroup3"); partyGroup.setDescription("This is Party Group 3"); // Save the changes to the Database partyGroup.save(); } catch (OException ex) { OConsole.print("Errors with Party Groups Example:\n\n" + ex.getMessage() + "\n"); } finally { if (partyGroup != null) PartyGroup.destroy(partyGroup); } } }

### `setShortName`

```java
public void setShortName(java.lang.String value) throws OException
```

Sets the Party Group Short Name MINIMUM_SYSTEM_VERSION: V102

**Parameters**
- value - The Party Group Short Name

**Throws**
- OException

**AvsFunction:** PARTY_GROUP_REC_SetShortName

**Example:** package com.olf.examples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyGroupExampleNew implements IScript { public void execute(IContainerContext context) throws OException { PartyGroup partyGroup = null; try { // Instantiate a new Party Group partyGroup = PartyGroup.newPartyGroup(); // These should not throw exceptions (i.e. - it's a new Party Group) partyGroup.setIntExtType(INT_EXT_TYPE.EXTERNAL_PARTY); partyGroup.setShortName("PartyGroup3"); partyGroup.setDescription("This is Party Group 3"); // Save the changes to the Database partyGroup.save(); } catch (OException ex) { OConsole.print("Errors with Party Groups Example:\n\n" + ex.getMessage() + "\n"); } finally { if (partyGroup != null) PartyGroup.destroy(partyGroup); } } }

### `setDescription`

```java
public void setDescription(java.lang.String value) throws OException
```

Sets the Party Group Description MINIMUM_SYSTEM_VERSION: V102

**Parameters**
- value - The Party Group Description

**Throws**
- OException

**AvsFunction:** PARTY_GROUP_REC_SetDescription

**Example:** package com.olf.examples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyGroupExampleNew implements IScript { public void execute(IContainerContext context) throws OException { PartyGroup partyGroup = null; try { // Instantiate a new Party Group partyGroup = PartyGroup.newPartyGroup(); // These should not throw exceptions (i.e. - it's a new Party Group) partyGroup.setIntExtType(INT_EXT_TYPE.EXTERNAL_PARTY); partyGroup.setShortName("PartyGroup3"); partyGroup.setDescription("This is Party Group 3"); // Save the changes to the Database partyGroup.save(); } catch (OException ex) { OConsole.print("Errors with Party Groups Example:\n\n" + ex.getMessage() + "\n"); } finally { if (partyGroup != null) PartyGroup.destroy(partyGroup); } } }

### `save`

```java
public OLF_RETURN_CODE save() throws OException
```

Saves the Party Group to the Database. ASSOCIATED_GUI_PROCESS: Party Group Editor MINIMUM_SYSTEM_VERSION: V102 SECURITY: Security Privilege 1210 is required to attempt to update Party Groups. Security Privilege 1215 is required to update Internal Party Groups. Security Privilege 1216 is required to update External Party Groups.

**Returns:** OLF_RETURN_SUCCEED on success, else failure.

**Throws**
- OException - Database errors. Also, the Short Name must be specified.

**AvsFunction:** PARTY_GROUP_REC_Save

**Example:** package com.olf.examples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyGroupExampleNew implements IScript { public void execute(IContainerContext context) throws OException { PartyGroup partyGroup = null; try { // Instantiate a new Party Group partyGroup = PartyGroup.newPartyGroup(); // These should not throw exceptions (i.e. - it's a new Party Group) partyGroup.setIntExtType(INT_EXT_TYPE.EXTERNAL_PARTY); partyGroup.setShortName("PartyGroup3"); partyGroup.setDescription("This is Party Group 3"); // Save the changes to the Database partyGroup.save(); } catch (OException ex) { OConsole.print("Errors with Party Groups Example:\n\n" + ex.getMessage() + "\n"); } finally { if (partyGroup != null) PartyGroup.destroy(partyGroup); } } }

### `compareTo`

```java
public int compareTo( PartyGroup pgr2) throws OException
```

Compares the first Party Group to the second Party Group to determine order. MINIMUM_SYSTEM_VERSION: V102

**Parameters**
- pgr2 - The Party Group for comparison

**Returns:** '0' if equivalent '< 0' if pgr1 comes before pgr2 '> 0' if pgr2 comes before pgr1

**Throws**
- OException

**AvsFunction:** PARTY_GROUP_REC_CompareTo

**Example:** package com.olf.examples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyGroupExampleRetrieve implements IScript { public void execute(IContainerContext context) throws OException { PartyGroup partyGroup = null; PartyGroup partyGroupCopy = null; PartyGroup partyGroupDb = null; try { // Retrieve the Party Group from the DB partyGroup = PartyGroup.retrieve(20788); partyGroupCopy = partyGroup.copy(); if (partyGroup.getId() != partyGroupCopy.getId()) { throw new OException("Group ID's do not match."); } if (partyGroup.getVersionNum() != partyGroupCopy.getVersionNum()) { throw new OException("Version Numbers do not match."); } if (partyGroup.getIntExtType() != partyGroupCopy.getIntExtType()) { throw new OException("Int/Ext Types do not match."); } if (!partyGroup.getShortName().equals(partyGroupCopy.getShortName())) { throw new OException("Short Names do not match."); } if (!partyGroup.getDescription().equals(partyGroupCopy.getDescription())) { throw new OException("Short Names do not match."); } INT_EXT_TYPE intExtType = (partyGroupCopy.getIntExtType() == INT_EXT_TYPE.EXTERNAL_PARTY ? INT_EXT_TYPE.INTERNAL_PARTY : INT_EXT_TYPE.EXTERNAL_PARTY); try { partyGroupCopy.setIntExtType(intExtType); } catch (OException ex) { // This is a known exception OConsole.print("Error changing Int/Ext Type: " + ex.getMessage() + "\n"); } partyGroupCopy.clearGroupId(); // These should not throw exceptions as we cleared the Group ID (i.e. - it's a new Party Group) String newName = "PartyGroup3"; partyGroupCopy.setIntExtType(intExtType); partyGroupCopy.setShortName(newName); partyGroupCopy.setDescription("This is Party Group 3"); // Save the changes to the Database partyGroupCopy.save(); partyGroupDb = PartyGroup.retrieve(newName); if (partyGroupCopy.equals(partyGroupDb) == 0) { throw new OException("The Party Groups are not equal"); } int comparisonValue = partyGroup.compareTo(partyGroupCopy); OConsole.print("The comparison value is: " + comparisonValue + "\n"); // Delete from the Database partyGroupDb.delete(); } catch (OException ex) { OConsole.print("Errors with Party Groups Example:\n\n" + ex.getMessage() + "\n"); } finally { if (partyGroup != null) PartyGroup.destroy(partyGroup); if (partyGroupCopy != null) PartyGroup.destroy(partyGroupCopy); if (partyGroupDb != null) PartyGroup.destroy(partyGroupDb); } } }

### `equals`

```java
public int equals( PartyGroup pgr2) throws OException
```

Determines if the two Party Groups are equivalent. MINIMUM_SYSTEM_VERSION: V102

**Parameters**
- pgr2 - The Party Group for comparison.

**Returns:** TRUE if equivalent, else FALSE.

**Throws**
- OException

**AvsFunction:** PARTY_GROUP_REC_Equals

**Example:** package com.olf.examples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyGroupExampleRetrieve implements IScript { public void execute(IContainerContext context) throws OException { PartyGroup partyGroup = null; PartyGroup partyGroupCopy = null; PartyGroup partyGroupDb = null; try { // Retrieve the Party Group from the DB partyGroup = PartyGroup.retrieve(20788); partyGroupCopy = partyGroup.copy(); if (partyGroup.getId() != partyGroupCopy.getId()) { throw new OException("Group ID's do not match."); } if (partyGroup.getVersionNum() != partyGroupCopy.getVersionNum()) { throw new OException("Version Numbers do not match."); } if (partyGroup.getIntExtType() != partyGroupCopy.getIntExtType()) { throw new OException("Int/Ext Types do not match."); } if (!partyGroup.getShortName().equals(partyGroupCopy.getShortName())) { throw new OException("Short Names do not match."); } if (!partyGroup.getDescription().equals(partyGroupCopy.getDescription())) { throw new OException("Short Names do not match."); } INT_EXT_TYPE intExtType = (partyGroupCopy.getIntExtType() == INT_EXT_TYPE.EXTERNAL_PARTY ? INT_EXT_TYPE.INTERNAL_PARTY : INT_EXT_TYPE.EXTERNAL_PARTY); try { partyGroupCopy.setIntExtType(intExtType); } catch (OException ex) { // This is a known exception OConsole.print("Error changing Int/Ext Type: " + ex.getMessage() + "\n"); } partyGroupCopy.clearGroupId(); // These should not throw exceptions as we cleared the Group ID (i.e. - it's a new Party Group) String newName = "PartyGroup3"; partyGroupCopy.setIntExtType(intExtType); partyGroupCopy.setShortName(newName); partyGroupCopy.setDescription("This is Party Group 3"); // Save the changes to the Database partyGroupCopy.save(); partyGroupDb = PartyGroup.retrieve(newName); if (partyGroupCopy.equals(partyGroupDb) == 0) { throw new OException("The Party Groups are not equal"); } int comparisonValue = partyGroup.compareTo(partyGroupCopy); OConsole.print("The comparison value is: " + comparisonValue + "\n"); // Delete from the Database partyGroupDb.delete(); } catch (OException ex) { OConsole.print("Errors with Party Groups Example:\n\n" + ex.getMessage() + "\n"); } finally { if (partyGroup != null) PartyGroup.destroy(partyGroup); if (partyGroupCopy != null) PartyGroup.destroy(partyGroupCopy); if (partyGroupDb != null) PartyGroup.destroy(partyGroupDb); } } }

### `delete`

```java
public OLF_RETURN_CODE delete() throws OException
```

Deletes the Party Group from the Database PREREQUISITES: The Group ID must be set. ASSOCIATED_GUI_PROCESS: Party Group Editor MINIMUM_SYSTEM_VERSION: V102 SECURITY: Security Privilege 1210 is required to attempt to update Party Groups. Security Privilege 1215 is required to update Internal Party Groups. Security Privilege 1216 is required to update External Party Groups.

**Returns:** OLF_RETURN_SUCCEED on success, else failure.

**Throws**
- OException - The user doesn't have proper Security Privileges, there are Parties linked to the Party Group, or there is a database error.

**AvsFunction:** PARTY_GROUP_REC_Delete

**Example:** package com.olf.examples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyGroupExampleRetrieve implements IScript { public void execute(IContainerContext context) throws OException { PartyGroup partyGroup = null; PartyGroup partyGroupCopy = null; PartyGroup partyGroupDb = null; try { // Retrieve the Party Group from the DB partyGroup = PartyGroup.retrieve(20788); partyGroupCopy = partyGroup.copy(); if (partyGroup.getId() != partyGroupCopy.getId()) { throw new OException("Group ID's do not match."); } if (partyGroup.getVersionNum() != partyGroupCopy.getVersionNum()) { throw new OException("Version Numbers do not match."); } if (partyGroup.getIntExtType() != partyGroupCopy.getIntExtType()) { throw new OException("Int/Ext Types do not match."); } if (!partyGroup.getShortName().equals(partyGroupCopy.getShortName())) { throw new OException("Short Names do not match."); } if (!partyGroup.getDescription().equals(partyGroupCopy.getDescription())) { throw new OException("Short Names do not match."); } INT_EXT_TYPE intExtType = (partyGroupCopy.getIntExtType() == INT_EXT_TYPE.EXTERNAL_PARTY ? INT_EXT_TYPE.INTERNAL_PARTY : INT_EXT_TYPE.EXTERNAL_PARTY); try { partyGroupCopy.setIntExtType(intExtType); } catch (OException ex) { // This is a known exception OConsole.print("Error changing Int/Ext Type: " + ex.getMessage() + "\n"); } partyGroupCopy.clearGroupId(); // These should not throw exceptions as we cleared the Group ID (i.e. - it's a new Party Group) String newName = "PartyGroup3"; partyGroupCopy.setIntExtType(intExtType); partyGroupCopy.setShortName(newName); partyGroupCopy.setDescription("This is Party Group 3"); // Save the changes to the Database partyGroupCopy.save(); partyGroupDb = PartyGroup.retrieve(newName); if (partyGroupCopy.equals(partyGroupDb) == 0) { throw new OException("The Party Groups are not equal"); } int comparisonValue = partyGroup.compareTo(partyGroupCopy); OConsole.print("The comparison value is: " + comparisonValue + "\n"); // Delete from the Database partyGroupDb.delete(); } catch (OException ex) { OConsole.print("Errors with Party Groups Example:\n\n" + ex.getMessage() + "\n"); } finally { if (partyGroup != null) PartyGroup.destroy(partyGroup); if (partyGroupCopy != null) PartyGroup.destroy(partyGroupCopy); if (partyGroupDb != null) PartyGroup.destroy(partyGroupDb); } } }

### `newPartyGroup`

```java
public static PartyGroup newPartyGroup() throws OException
```

Creates a new Party Group with default values. ASSOCIATED_GUI_PROCESS: New Party Group. MINIMUM_SYSTEM_VERSION: V102

**Returns:** The new Party Group, else NULL on failuire.

**Throws**
- OException - When there is no more memory.

**AvsFunction:** PARTY_GROUP_REC_New

**Example:** package com.olf.examples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyGroupExampleNew implements IScript { public void execute(IContainerContext context) throws OException { PartyGroup partyGroup = null; try { // Instantiate a new Party Group partyGroup = PartyGroup.newPartyGroup(); // These should not throw exceptions (i.e. - it's a new Party Group) partyGroup.setIntExtType(INT_EXT_TYPE.EXTERNAL_PARTY); partyGroup.setShortName("PartyGroup3"); partyGroup.setDescription("This is Party Group 3"); // Save the changes to the Database partyGroup.save(); } catch (OException ex) { OConsole.print("Errors with Party Groups Example:\n\n" + ex.getMessage() + "\n"); } finally { if (partyGroup != null) PartyGroup.destroy(partyGroup); } } }

### `retrieve`

```java
public static PartyGroup retrieve(int group_id) throws OException
```

Retrieves the Party Group from the Database. If no Group ID, Short Name, or Version Number are specified, it will use the values stored in the Party Group. After retrieval, the Party Group will have the values retrieved from the database. ASSOCIATED_GUI_PROCESS: Party Group Editor MINIMUM_SYSTEM_VERSION: V102

**Parameters**
- group_id - The Party Group ID

**Returns:** The Party Group.

**Throws**
- OException - Database errors.

**AvsFunction:** SCRIPT_PARTY_GROUP_REC_RetrieveByIdAndVersion

**Example:** package com.olf.examples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyGroupExampleRetrieve implements IScript { public void execute(IContainerContext context) throws OException { PartyGroup partyGroup = null; PartyGroup partyGroupCopy = null; PartyGroup partyGroupDb = null; try { // Retrieve the Party Group from the DB partyGroup = PartyGroup.retrieve(20788); partyGroupCopy = partyGroup.copy(); if (partyGroup.getId() != partyGroupCopy.getId()) { throw new OException("Group ID's do not match."); } if (partyGroup.getVersionNum() != partyGroupCopy.getVersionNum()) { throw new OException("Version Numbers do not match."); } if (partyGroup.getIntExtType() != partyGroupCopy.getIntExtType()) { throw new OException("Int/Ext Types do not match."); } if (!partyGroup.getShortName().equals(partyGroupCopy.getShortName())) { throw new OException("Short Names do not match."); } if (!partyGroup.getDescription().equals(partyGroupCopy.getDescription())) { throw new OException("Short Names do not match."); } INT_EXT_TYPE intExtType = (partyGroupCopy.getIntExtType() == INT_EXT_TYPE.EXTERNAL_PARTY ? INT_EXT_TYPE.INTERNAL_PARTY : INT_EXT_TYPE.EXTERNAL_PARTY); try { partyGroupCopy.setIntExtType(intExtType); } catch (OException ex) { // This is a known exception OConsole.print("Error changing Int/Ext Type: " + ex.getMessage() + "\n"); } partyGroupCopy.clearGroupId(); // These should not throw exceptions as we cleared the Group ID (i.e. - it's a new Party Group) String newName = "PartyGroup3"; partyGroupCopy.setIntExtType(intExtType); partyGroupCopy.setShortName(newName); partyGroupCopy.setDescription("This is Party Group 3"); // Save the changes to the Database partyGroupCopy.save(); partyGroupDb = PartyGroup.retrieve(newName); if (partyGroupCopy.equals(partyGroupDb) == 0) { throw new OException("The Party Groups are not equal"); } int comparisonValue = partyGroup.compareTo(partyGroupCopy); OConsole.print("The comparison value is: " + comparisonValue + "\n"); // Delete from the Database partyGroupDb.delete(); } catch (OException ex) { OConsole.print("Errors with Party Groups Example:\n\n" + ex.getMessage() + "\n"); } finally { if (partyGroup != null) PartyGroup.destroy(partyGroup); if (partyGroupCopy != null) PartyGroup.destroy(partyGroupCopy); if (partyGroupDb != null) PartyGroup.destroy(partyGroupDb); } } }

### `retrieve`

```java
public static PartyGroup retrieve(int group_id, int version_num) throws OException
```

Retrieves the Party Group from the Database. If no Group ID, Short Name, or Version Number are specified, it will use the values stored in the Party Group. After retrieval, the Party Group will have the values retrieved from the database. ASSOCIATED_GUI_PROCESS: Party Group Editor MINIMUM_SYSTEM_VERSION: V102

**Parameters**
- group_id - The Party Group ID
- version_num - The Party Group Version Number

**Returns:** The Party Group.

**Throws**
- OException - Database errors.

**AvsFunction:** SCRIPT_PARTY_GROUP_REC_RetrieveByIdAndVersion

**Example:** package com.olf.examples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyGroupExampleRetrieve implements IScript { public void execute(IContainerContext context) throws OException { PartyGroup partyGroup = null; PartyGroup partyGroupCopy = null; PartyGroup partyGroupDb = null; try { // Retrieve the Party Group from the DB partyGroup = PartyGroup.retrieve(20788, 0); partyGroupCopy = partyGroup.copy(); if (partyGroup.getId() != partyGroupCopy.getId()) { throw new OException("Group ID's do not match."); } if (partyGroup.getVersionNum() != partyGroupCopy.getVersionNum()) { throw new OException("Version Numbers do not match."); } if (partyGroup.getIntExtType() != partyGroupCopy.getIntExtType()) { throw new OException("Int/Ext Types do not match."); } if (!partyGroup.getShortName().equals(partyGroupCopy.getShortName())) { throw new OException("Short Names do not match."); } if (!partyGroup.getDescription().equals(partyGroupCopy.getDescription())) { throw new OException("Short Names do not match."); } INT_EXT_TYPE intExtType = (partyGroupCopy.getIntExtType() == INT_EXT_TYPE.EXTERNAL_PARTY ? INT_EXT_TYPE.INTERNAL_PARTY : INT_EXT_TYPE.EXTERNAL_PARTY); try { partyGroupCopy.setIntExtType(intExtType); } catch (OException ex) { // This is a known exception OConsole.print("Error changing Int/Ext Type: " + ex.getMessage() + "\n"); } partyGroupCopy.clearGroupId(); // These should not throw exceptions as we cleared the Group ID (i.e. - it's a new Party Group) String newName = "PartyGroup3"; partyGroupCopy.setIntExtType(intExtType); partyGroupCopy.setShortName(newName); partyGroupCopy.setDescription("This is Party Group 3"); // Save the changes to the Database partyGroupCopy.save(); partyGroupDb = PartyGroup.retrieve(newName, 0); if (partyGroupCopy.equals(partyGroupDb) == 0) { throw new OException("The Party Groups are not equal"); } int comparisonValue = partyGroup.compareTo(partyGroupCopy); OConsole.print("The comparison value is: " + comparisonValue + "\n"); // Delete from the Database partyGroupDb.delete(); } catch (OException ex) { OConsole.print("Errors with Party Groups Example:\n\n" + ex.getMessage() + "\n"); } finally { if (partyGroup != null) PartyGroup.destroy(partyGroup); if (partyGroupCopy != null) PartyGroup.destroy(partyGroupCopy); if (partyGroupDb != null) PartyGroup.destroy(partyGroupDb); } } }

### `retrieve`

```java
public static PartyGroup retrieve(java.lang.String short_name) throws OException
```

Retrieves the Party Group from the Database. If no Group ID, Short Name, or Version Number are specified, it will use the values stored in the Party Group. After retrieval, the Party Group will have the values retrieved from the database. ASSOCIATED_GUI_PROCESS: Party Group Editor MINIMUM_SYSTEM_VERSION: V102

**Parameters**
- short_name - The Party Group Short Name

**Returns:** The Party Group.

**Throws**
- OException - Database errors.

**AvsFunction:** SCRIPT_PARTY_GROUP_REC_RetrieveByNameAndVersion

**Example:** package com.olf.examples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyGroupExampleRetrieve implements IScript { public void execute(IContainerContext context) throws OException { PartyGroup partyGroup = null; PartyGroup partyGroupCopy = null; PartyGroup partyGroupDb = null; try { // Retrieve the Party Group from the DB partyGroup = PartyGroup.retrieve(20788); partyGroupCopy = partyGroup.copy(); if (partyGroup.getId() != partyGroupCopy.getId()) { throw new OException("Group ID's do not match."); } if (partyGroup.getVersionNum() != partyGroupCopy.getVersionNum()) { throw new OException("Version Numbers do not match."); } if (partyGroup.getIntExtType() != partyGroupCopy.getIntExtType()) { throw new OException("Int/Ext Types do not match."); } if (!partyGroup.getShortName().equals(partyGroupCopy.getShortName())) { throw new OException("Short Names do not match."); } if (!partyGroup.getDescription().equals(partyGroupCopy.getDescription())) { throw new OException("Short Names do not match."); } INT_EXT_TYPE intExtType = (partyGroupCopy.getIntExtType() == INT_EXT_TYPE.EXTERNAL_PARTY ? INT_EXT_TYPE.INTERNAL_PARTY : INT_EXT_TYPE.EXTERNAL_PARTY); try { partyGroupCopy.setIntExtType(intExtType); } catch (OException ex) { // This is a known exception OConsole.print("Error changing Int/Ext Type: " + ex.getMessage() + "\n"); } partyGroupCopy.clearGroupId(); // These should not throw exceptions as we cleared the Group ID (i.e. - it's a new Party Group) String newName = "PartyGroup3"; partyGroupCopy.setIntExtType(intExtType); partyGroupCopy.setShortName(newName); partyGroupCopy.setDescription("This is Party Group 3"); // Save the changes to the Database partyGroupCopy.save(); partyGroupDb = PartyGroup.retrieve(newName); if (partyGroupCopy.equals(partyGroupDb) == 0) { throw new OException("The Party Groups are not equal"); } int comparisonValue = partyGroup.compareTo(partyGroupCopy); OConsole.print("The comparison value is: " + comparisonValue + "\n"); // Delete from the Database partyGroupDb.delete(); } catch (OException ex) { OConsole.print("Errors with Party Groups Example:\n\n" + ex.getMessage() + "\n"); } finally { if (partyGroup != null) PartyGroup.destroy(partyGroup); if (partyGroupCopy != null) PartyGroup.destroy(partyGroupCopy); if (partyGroupDb != null) PartyGroup.destroy(partyGroupDb); } } }

### `retrieve`

```java
public static PartyGroup retrieve(java.lang.String short_name, int version_num) throws OException
```

Retrieves the Party Group from the Database. If no Group ID, Short Name, or Version Number are specified, it will use the values stored in the Party Group. After retrieval, the Party Group will have the values retrieved from the database. ASSOCIATED_GUI_PROCESS: Party Group Editor MINIMUM_SYSTEM_VERSION: V102

**Parameters**
- short_name - The Party Group Short Name
- version_num - The Party Group Version Number

**Returns:** The Party Group.

**Throws**
- OException - Database errors.

**AvsFunction:** SCRIPT_PARTY_GROUP_REC_RetrieveByNameAndVersion

**Example:** package com.olf.examples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyGroupExampleRetrieve implements IScript { public void execute(IContainerContext context) throws OException { PartyGroup partyGroup = null; PartyGroup partyGroupCopy = null; PartyGroup partyGroupDb = null; try { // Retrieve the Party Group from the DB partyGroup = PartyGroup.retrieve(20788, 0); partyGroupCopy = partyGroup.copy(); if (partyGroup.getId() != partyGroupCopy.getId()) { throw new OException("Group ID's do not match."); } if (partyGroup.getVersionNum() != partyGroupCopy.getVersionNum()) { throw new OException("Version Numbers do not match."); } if (partyGroup.getIntExtType() != partyGroupCopy.getIntExtType()) { throw new OException("Int/Ext Types do not match."); } if (!partyGroup.getShortName().equals(partyGroupCopy.getShortName())) { throw new OException("Short Names do not match."); } if (!partyGroup.getDescription().equals(partyGroupCopy.getDescription())) { throw new OException("Short Names do not match."); } INT_EXT_TYPE intExtType = (partyGroupCopy.getIntExtType() == INT_EXT_TYPE.EXTERNAL_PARTY ? INT_EXT_TYPE.INTERNAL_PARTY : INT_EXT_TYPE.EXTERNAL_PARTY); try { partyGroupCopy.setIntExtType(intExtType); } catch (OException ex) { // This is a known exception OConsole.print("Error changing Int/Ext Type: " + ex.getMessage() + "\n"); } partyGroupCopy.clearGroupId(); // These should not throw exceptions as we cleared the Group ID (i.e. - it's a new Party Group) String newName = "PartyGroup3"; partyGroupCopy.setIntExtType(intExtType); partyGroupCopy.setShortName(newName); partyGroupCopy.setDescription("This is Party Group 3"); // Save the changes to the Database partyGroupCopy.save(); partyGroupDb = PartyGroup.retrieve(newName, 0); if (partyGroupCopy.equals(partyGroupDb) == 0) { throw new OException("The Party Groups are not equal"); } int comparisonValue = partyGroup.compareTo(partyGroupCopy); OConsole.print("The comparison value is: " + comparisonValue + "\n"); // Delete from the Database partyGroupDb.delete(); } catch (OException ex) { OConsole.print("Errors with Party Groups Example:\n\n" + ex.getMessage() + "\n"); } finally { if (partyGroup != null) PartyGroup.destroy(partyGroup); if (partyGroupCopy != null) PartyGroup.destroy(partyGroupCopy); if (partyGroupDb != null) PartyGroup.destroy(partyGroupDb); } } }

### `destroy`

```java
public static void destroy( PartyGroup pgr)
```

Destroys the Party Group MINIMUM_SYSTEM_VERSION: V102

**Parameters**
- pgr -

**AvsFunction:** PARTY_GROUP_REC_Destroy

**Example:** package com.olf.examples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyGroupExampleNew implements IScript { public void execute(IContainerContext context) throws OException { PartyGroup partyGroup = null; try { // Instantiate a new Party Group partyGroup = PartyGroup.newPartyGroup(); // These should not throw exceptions (i.e. - it's a new Party Group) partyGroup.setIntExtType(INT_EXT_TYPE.EXTERNAL_PARTY); partyGroup.setShortName("PartyGroup3"); partyGroup.setDescription("This is Party Group 3"); // Save the changes to the Database partyGroup.save(); } catch (OException ex) { OConsole.print("Errors with Party Groups Example:\n\n" + ex.getMessage() + "\n"); } finally { if (partyGroup != null) PartyGroup.destroy(partyGroup); } } }

## Source examples

```java
package com.olf.examples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyGroupExampleRetrieve implements IScript { public void execute(IContainerContext context) throws OException { PartyGroup partyGroup = null; PartyGroup partyGroupCopy = null; PartyGroup partyGroupDb = null; try { // Retrieve the Party Group from the DB partyGroup = PartyGroup.retrieve(20788); partyGroupCopy = partyGroup.copy(); if (partyGroup.getId() != partyGroupCopy.getId()) { throw new OException("Group ID's do not match."); } if (partyGroup.getVersionNum() != partyGroupCopy.getVersionNum()) { throw new OException("Version Numbers do not match."); } if (partyGroup.getIntExtType() != partyGroupCopy.getIntExtType()) { throw new OException("Int/Ext Types do not match."); } if (!partyGroup.getShortName().equals(partyGroupCopy.getShortName())) { throw new OException("Short Names do not match."); } if (!partyGroup.getDescription().equals(partyGroupCopy.getDescription())) { throw new OException("Short Names do not match."); } INT_EXT_TYPE intExtType = (partyGroupCopy.getIntExtType() == INT_EXT_TYPE.EXTERNAL_PARTY ? INT_EXT_TYPE.INTERNAL_PARTY : INT_EXT_TYPE.EXTERNAL_PARTY); try { partyGroupCopy.setIntExtType(intExtType); } catch (OException ex) { // This is a known exception OConsole.print("Error changing Int/Ext Type: " + ex.getMessage() + "\n"); } partyGroupCopy.clearGroupId(); // These should not throw exceptions as we cleared the Group ID (i.e. - it's a new Party Group) String newName = "PartyGroup3"; partyGroupCopy.setIntExtType(intExtType); partyGroupCopy.setShortName(newName); partyGroupCopy.setDescription("This is Party Group 3"); // Save the changes to the Database partyGroupCopy.save(); partyGroupDb = PartyGroup.retrieve(newName); if (partyGroupCopy.equals(partyGroupDb) == 0) { throw new OException("The Party Groups are not equal"); } int comparisonValue = partyGroup.compareTo(partyGroupCopy); OConsole.print("The comparison value is: " + comparisonValue + "\n"); // Delete from the Database partyGroupDb.delete(); } catch (OException ex) { OConsole.print("Errors with Party Groups Example:\n\n" + ex.getMessage() + "\n"); } finally { if (partyGroup != null) PartyGroup.destroy(partyGroup); if (partyGroupCopy != null) PartyGroup.destroy(partyGroupCopy); if (partyGroupDb != null) PartyGroup.destroy(partyGroupDb); } } }
```

```java
package com.olf.examples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyGroupExampleNew implements IScript { public void execute(IContainerContext context) throws OException { PartyGroup partyGroup = null; try { // Instantiate a new Party Group partyGroup = PartyGroup.newPartyGroup(); // These should not throw exceptions (i.e. - it's a new Party Group) partyGroup.setIntExtType(INT_EXT_TYPE.EXTERNAL_PARTY); partyGroup.setShortName("PartyGroup3"); partyGroup.setDescription("This is Party Group 3"); // Save the changes to the Database partyGroup.save(); } catch (OException ex) { OConsole.print("Errors with Party Groups Example:\n\n" + ex.getMessage() + "\n"); } finally { if (partyGroup != null) PartyGroup.destroy(partyGroup); } } }
```

```java
package com.olf.examples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyGroupExampleRetrieve implements IScript { public void execute(IContainerContext context) throws OException { PartyGroup partyGroup = null; PartyGroup partyGroupCopy = null; PartyGroup partyGroupDb = null; try { // Retrieve the Party Group from the DB partyGroup = PartyGroup.retrieve(20788, 0); partyGroupCopy = partyGroup.copy(); if (partyGroup.getId() != partyGroupCopy.getId()) { throw new OException("Group ID's do not match."); } if (partyGroup.getVersionNum() != partyGroupCopy.getVersionNum()) { throw new OException("Version Numbers do not match."); } if (partyGroup.getIntExtType() != partyGroupCopy.getIntExtType()) { throw new OException("Int/Ext Types do not match."); } if (!partyGroup.getShortName().equals(partyGroupCopy.getShortName())) { throw new OException("Short Names do not match."); } if (!partyGroup.getDescription().equals(partyGroupCopy.getDescription())) { throw new OException("Short Names do not match."); } INT_EXT_TYPE intExtType = (partyGroupCopy.getIntExtType() == INT_EXT_TYPE.EXTERNAL_PARTY ? INT_EXT_TYPE.INTERNAL_PARTY : INT_EXT_TYPE.EXTERNAL_PARTY); try { partyGroupCopy.setIntExtType(intExtType); } catch (OException ex) { // This is a known exception OConsole.print("Error changing Int/Ext Type: " + ex.getMessage() + "\n"); } partyGroupCopy.clearGroupId(); // These should not throw exceptions as we cleared the Group ID (i.e. - it's a new Party Group) String newName = "PartyGroup3"; partyGroupCopy.setIntExtType(intExtType); partyGroupCopy.setShortName(newName); partyGroupCopy.setDescription("This is Party Group 3"); // Save the changes to the Database partyGroupCopy.save(); partyGroupDb = PartyGroup.retrieve(newName, 0); if (partyGroupCopy.equals(partyGroupDb) == 0) { throw new OException("The Party Groups are not equal"); } int comparisonValue = partyGroup.compareTo(partyGroupCopy); OConsole.print("The comparison value is: " + comparisonValue + "\n"); // Delete from the Database partyGroupDb.delete(); } catch (OException ex) { OConsole.print("Errors with Party Groups Example:\n\n" + ex.getMessage() + "\n"); } finally { if (partyGroup != null) PartyGroup.destroy(partyGroup); if (partyGroupCopy != null) PartyGroup.destroy(partyGroupCopy); if (partyGroupDb != null) PartyGroup.destroy(partyGroupDb); } } }
```

## Provenance

Embedded pages: `PartyGroup.html`, `PartyGroup_1.html`
