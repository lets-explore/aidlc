# RateMatrix

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class RateMatrix extends OIntPtr implements java.lang.AutoCloseable`

API functionality to create, destroy, update, set and get the global rate matrix

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static RateMatrix wrapCPtr(long cPtr, boolean ownPtr)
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

### `setName`

```java
public void setName(java.lang.String matrix_name) throws OException
```

Sets the matrix name PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V16 SECURITY: No SPECIFIC_CONTEXT: No

**Parameters**
- matrix_name - The new name of the rate matrix

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrix_SetName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { RateMatrix rm = RateMatrix.create("New Matrix"); rm.setName("Changed Name"); } catch (OException ex) { } } }

### `setCurrency`

```java
public void setCurrency(java.lang.String currency_name) throws OException
```

Sets the matrix currency PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V16 SECURITY: No SPECIFIC_CONTEXT: No

**Parameters**
- currency_name - The currency name

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrix_SetCurrency

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int currencyId = 10000; RateMatrix rm = RateMatrix.create("New Matrix"); rm.setCurrency("USD"); } catch (OException ex) { } } }

### `setActive`

```java
public void setActive(boolean is_active) throws OException
```

Sets the matrix's active flag PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V16 SECURITY: No SPECIFIC_CONTEXT: No

**Parameters**
- is_active - True to set this rate matrix as active. False to set this rate matrix as not active

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrix_SetActive

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { RateMatrix rm = RateMatrix.create("New Matrix"); rm.setActive(true); } catch (OException ex) { } } }

### `setNoticeDays`

```java
public void setNoticeDays(int notice_days) throws OException
```

Set the rate matrix notice days PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V16 SECURITY: No SPECIFIC_CONTEXT: No

**Parameters**
- notice_days - The number of notice days

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrix_SetNoticeDays

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { RateMatrix rm = RateMatrix.create("New Matrix"); rm.setNoticeDays(10); } catch (OException ex) { } } }

### `setHolidaySchedule`

```java
public void setHolidaySchedule(java.lang.String holiday_schedule_name) throws OException
```

Sets the holiday schedule to be used by the rate matrix PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V16 SECURITY: No SPECIFIC_CONTEXT: No

**Parameters**
- holiday_schedule_name - The holiday schedule

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrix_SetHolidaySchedule

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); rm.setHolidaySchedule("NYC"); } }

### `getId`

```java
public int getId() throws OException
```

Retrieves the rate matrix id PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V16 SECURITY: No SPECIFIC_CONTEXT: No

**Returns:** No

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrix_GetId

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { RateMatrix rm = RateMatrix.retrieveByName("Existing Rate Matrix"); int rateMatrixId = rm.getId(10); } catch (OException ex) { } } }

### `getName`

```java
public java.lang.String getName() throws OException
```

Retrieves the rate matrix name PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V16 SECURITY: No SPECIFIC_CONTEXT: No

**Returns:** No

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrix_GetName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { RateMatrix rm = RateMatrix.retrieveByName("Existing Rate Matrix"); String rateMatrixName = rm.getName(); } catch (OException ex) { } } }

### `getCurrency`

```java
public java.lang.String getCurrency() throws OException
```

Retrieves the matrix currency PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V16 SECURITY: No SPECIFIC_CONTEXT: No

**Returns:** No

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrix_GetCurrency

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { RateMatrix rm = RateMatrix.retrieveByName("Existing Rate Matrix"); String currency = rm.getCurrency(); } catch (OException ex) { } } }

### `getActive`

```java
public boolean getActive() throws OException
```

Retrieve the rate matrix active flag PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V16 SECURITY: No SPECIFIC_CONTEXT: No

**Returns:** No

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrix_GetActive

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { RateMatrix rm = RateMatrix.retrieveByName("Existing Rate Matrix"); Boolean isActive = rm.getActive(); } catch (OException ex) { } } }

### `getNoticeDays`

```java
public int getNoticeDays() throws OException
```

Retrieves the matrix notice days PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V16 SECURITY: No SPECIFIC_CONTEXT: No

**Returns:** No

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrix_GetNoticeDays

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { RateMatrix rm = RateMatrix.retrieveByName("Existing Rate Matrix"); int noticeDays = rm.getNoticeDays(); } catch (OException ex) { } } }

### `getHolidaySchedule`

```java
public java.lang.String getHolidaySchedule() throws OException
```

Retrieves the rate matrix holiday schedule PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V16 SECURITY: No SPECIFIC_CONTEXT: No

**Returns:** No

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrix_GetHolidaySchedule

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { RateMatrix rm = RateMatrix.retrieveByName("Existing Rate Matrix"); String holidaySchedule = rm.getHolidaySchedule(); } catch (OException ex) { } } }

### `createKey`

```java
public RateMatrixKey createKey() throws OException
```

Creates a new matrix key for use to find rate matrix entries PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V16 SECURITY: No SPECIFIC_CONTEXT: No

**Returns:** No

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrix_CreateKey

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntry rme = rm.findEntry(rmk); if (rme != null) { rme.authorize(); rm.save(); } rm.destroy(); } }

### `addEntry`

```java
public RateMatrixEntry addEntry() throws OException
```

Creates a new matrix entry. PREREQUISITES: No ASSOCIATED_GUI_PROCESS: Global rate matrix screen. This method is similar to clicking the "Add" button. MINIMUM_SYSTEM_VERSION: V16 SECURITY: No SPECIFIC_CONTEXT: No

**Returns:** On success, a new Rate Matrix Entry object will be returned. On failure, an OException will be thrown.

**Throws**
- OException - OException will be thrown if a Rate Matrix Entry cannot be created.

**AvsFunction:** SCRIPT_RateMatrix_AddEntry

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.create("testMatrix"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixEntry rme = rm.addEntry(); rme.setRate(1.3); rme.setMinBalance(5000.0); rme.setMaxBalance(100000.0); rme.setEffectiveDate(effectiveDate); rme.authorize(); rm.save(); rm.destroy(); } }

### `findEntry`

```java
public RateMatrixEntry findEntry( RateMatrixKey rate_matrix_key) throws OException
```

This method is used to find a particular RateMatrixEntry PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V16 SECURITY: No SPECIFIC_CONTEXT: No

**Parameters**
- rate_matrix_key - A RateMatrixKey object representing the entry to find.

**Returns:** On success, the RateMatrixEntry that matched the RateMatrixKey will be returned. NULL will be returned if no RateMatrixEntry was found

**Throws**
- OException - OException can be thrown if the parameters are invalid

**AvsFunction:** SCRIPT_RateMatrix_FindEntry

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntry rme = rm.findEntry(rmk); if (rme != null) { rme.delete(); rm.save(); } rm.destroy(); } }

### `findEntries`

```java
public RateMatrixEntries findEntries( RateMatrixKey rate_matrix_key) throws OException
```

Will return the matrix entries from the matrix PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V16 SECURITY: No SPECIFIC_CONTEXT: No

**Parameters**
- rate_matrix_key - A RateMatrixKey object representing the entry to find

**Returns:** No

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrix_FindEntries

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntries rmes = rm.findEntries(rmk); if (rmes != null) { int length = rmes.getLength(); if (length > 0) { for (int curEntry = 0; curEntry < length; curEntry++) { RateMatrixEntry rme = rmes.getEntry(curEntry); //process rate matrix entry } rm.save(); } } rm.destroy(); } }

### `getAllEntries`

```java
public RateMatrixEntries getAllEntries() throws OException
```

Will return all entries for the rate matrix PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V16 SECURITY: No SPECIFIC_CONTEXT: No

**Returns:** No

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrix_GetAllEntries

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); RateMatrixEntries rmes = rm.getAllEntries(); if (rmes != null) { int length = rmes.getLength(); if (length > 0) { for (int curEntry = 0; curEntry < length; curEntry++) { RateMatrixEntry rme = rmes.getEntry(curEntry); //process rate matrix entry } rm.save(); } } rm.destroy(); } }

### `getAllAuthorizedEntries`

```java
public RateMatrixEntries getAllAuthorizedEntries() throws OException
```

Will return all authorized entries for the rate matrix PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V16 SECURITY: No SPECIFIC_CONTEXT: No

**Returns:** No

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrix_GetAllAuthorized

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); RateMatrixEntries rmes = rm.getAllAuthorized(); if (rmes != null) { int length = rmes.getLength(); if (length > 0) { for (int curEntry = 0; curEntry < length; curEntry++) { RateMatrixEntry rme = rmes.getEntry(curEntry); //process rate matrix entry } rm.save(); } } rm.destroy(); } }

### `getAllProposedEntries`

```java
public RateMatrixEntries getAllProposedEntries() throws OException
```

Will return all proposed entries for the rate matrix PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V16 SECURITY: No SPECIFIC_CONTEXT: No

**Returns:** No

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrix_GetAllProposed

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); RateMatrixEntries rmes = rm.getAllProposed(); if (rmes != null) { int length = rmes.getLength(); if (length > 0) { for (int curEntry = 0; curEntry < length; curEntry++) { RateMatrixEntry rme = rmes.getEntry(curEntry); //process rate matrix entry } rm.save(); } } rm.destroy(); } }

### `authorizeAll`

```java
public void authorizeAll() throws OException
```

Authorizes all rates currently at a status of "Proposed" PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V16 SECURITY: Security privilege 18010 ('Authorize Call-Notice Reset') is required SPECIFIC_CONTEXT: No

**Throws**
- OException - An OException will be thrown if the minimum balance is larger than the maximum balance for any entry, or if the effective date / minimum balance / maximum balance combination for an entry overlaps with any other entry.

**AvsFunction:** SCRIPT_RateMatrix_AuthorizeAll

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); rm.authorizeAll(); RateMatrixLinkedAccounts rmlas = rm.retrieveLinkedAccounts(); rm.saveWithPropagation(rmlas); } }

### `saveWithPropagation`

```java
public void saveWithPropagation() throws OException
```

Saves changes to the rate matrix and tries to propagate newly authorized rates. Any linked account that does not already have a rate authorized for the effective date, minimum balance, and maximum balance will be eligible for rate propagation. PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V16 SECURITY: Security privilege 18000 ('Enter Call-Notice Reset') is required SPECIFIC_CONTEXT: No

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrix_SaveWithPropagationToAllApplicableAccounts

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); rm.authorizeAll(); rm.saveWithPropagation(); } }

### `saveWithPropagation`

```java
public void saveWithPropagation( RateMatrixLinkedAccounts rate_matrix_linked_accounts) throws OException
```

Saves changes to the rate matrix and tries to propagate newly authorized rates. Newly authorized rates will be progpagated to the specified linked accounts. PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V16 SECURITY: Security privilege 18000 ('Enter Call-Notice Reset') is required SPECIFIC_CONTEXT: No

**Parameters**
- rate_matrix_linked_accounts - The linked accounts to which the rates should be propagated

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrix_SaveWithPropagationToSpecifiedAccounts

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); rm.authorizeAll(); RateMatrixLinkedAccounts rmlas = rm.retrieveLinkedAccounts(); rm.saveWithPropagation(rmlas); } }

### `save`

```java
public void save() throws OException
```

Saves changes to the rate matrix. No rate propagation will occur PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V16 SECURITY: Security privilege 18000 ('Enter Call-Notice Reset') is required SPECIFIC_CONTEXT: No

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrix_SaveRatesOnly

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); rm.authorizeAll(); rm.save(); } }

### `retrieveLinkedAccounts`

```java
public RateMatrixLinkedAccounts retrieveLinkedAccounts() throws OException
```

Retrieves a collection of accounts that are linked to this rate matrix PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V16 SECURITY: No SPECIFIC_CONTEXT: No

**Returns:** No

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrix_RetrieveLinkedAccounts

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); rm.authorizeAll(); RateMatrixLinkedAccounts rmlas = rm.retrieveLinkedAccounts(); rm.saveWithPropagation(rmlas); } }

### `create`

```java
public static RateMatrix create(java.lang.String matrix_name) throws OException
```

Creates a new rate matrix PREREQUISITES: No MINIMUM_SYSTEM_VERSION: V16 SECURITY: No SPECIFIC_CONTEXT: No

**Parameters**
- matrix_name - The name of the newly created rate matrix

**Returns:** On success a RateMatrixPtr; on failure NULL

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrix_Create

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.create("testMatrix"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixEntry rme = rm.addEntry(); rme.setRate(1.3); rme.setMinBalance(5000.0); rme.setMaxBalance(100000.0); rme.setEffectiveDate(effectiveDate); rme.authorize(); rm.save(); rm.destroy(); } }

### `retrieveByName`

```java
public static RateMatrix retrieveByName(java.lang.String matrix_name) throws OException
```

Will retrieve a rate matrix by name PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V16 SECURITY: No SPECIFIC_CONTEXT: No

**Parameters**
- matrix_name - The name of the matrix to retrieve

**Returns:** No

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrix_RetrieveByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { RateMatrix rm = RateMatrix.retrieveByName("Matrix Name"); } catch (OException ex) { } } }

### `RateMatrix_Destroy`

```java
public static void RateMatrix_Destroy( RateMatrix rate_matrix)
```

Destroys an existing rate matrix object PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V16 SECURITY: No SPECIFIC_CONTEXT: No

**Parameters**
- rate_matrix - The rate matrix to destroy

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_RateMatrix_Destroy

**Example:** //this method is not meant to be called directly. Instead, use the "destroy" instance method

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { RateMatrix rm = RateMatrix.create("New Matrix"); rm.setName("Changed Name"); } catch (OException ex) { } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int currencyId = 10000; RateMatrix rm = RateMatrix.create("New Matrix"); rm.setCurrency("USD"); } catch (OException ex) { } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { RateMatrix rm = RateMatrix.create("New Matrix"); rm.setActive(true); } catch (OException ex) { } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { RateMatrix rm = RateMatrix.create("New Matrix"); rm.setNoticeDays(10); } catch (OException ex) { } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); rm.setHolidaySchedule("NYC"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { RateMatrix rm = RateMatrix.retrieveByName("Existing Rate Matrix"); int rateMatrixId = rm.getId(10); } catch (OException ex) { } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { RateMatrix rm = RateMatrix.retrieveByName("Existing Rate Matrix"); String rateMatrixName = rm.getName(); } catch (OException ex) { } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { RateMatrix rm = RateMatrix.retrieveByName("Existing Rate Matrix"); String currency = rm.getCurrency(); } catch (OException ex) { } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { RateMatrix rm = RateMatrix.retrieveByName("Existing Rate Matrix"); Boolean isActive = rm.getActive(); } catch (OException ex) { } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { RateMatrix rm = RateMatrix.retrieveByName("Existing Rate Matrix"); int noticeDays = rm.getNoticeDays(); } catch (OException ex) { } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { RateMatrix rm = RateMatrix.retrieveByName("Existing Rate Matrix"); String holidaySchedule = rm.getHolidaySchedule(); } catch (OException ex) { } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntry rme = rm.findEntry(rmk); if (rme != null) { rme.authorize(); rm.save(); } rm.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.create("testMatrix"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixEntry rme = rm.addEntry(); rme.setRate(1.3); rme.setMinBalance(5000.0); rme.setMaxBalance(100000.0); rme.setEffectiveDate(effectiveDate); rme.authorize(); rm.save(); rm.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntry rme = rm.findEntry(rmk); if (rme != null) { rme.delete(); rm.save(); } rm.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); ODateTime effectiveDate = ODateTime.strToDateTime("1/1/2016"); RateMatrixKey rmk = rm.createKey(); rmk.setMinBalance(5000.0); rmk.setMaxBalance(100000.0); rmk.setEffectiveDate(effectiveDate); RateMatrixEntries rmes = rm.findEntries(rmk); if (rmes != null) { int length = rmes.getLength(); if (length > 0) { for (int curEntry = 0; curEntry < length; curEntry++) { RateMatrixEntry rme = rmes.getEntry(curEntry); //process rate matrix entry } rm.save(); } } rm.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); RateMatrixEntries rmes = rm.getAllEntries(); if (rmes != null) { int length = rmes.getLength(); if (length > 0) { for (int curEntry = 0; curEntry < length; curEntry++) { RateMatrixEntry rme = rmes.getEntry(curEntry); //process rate matrix entry } rm.save(); } } rm.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); RateMatrixEntries rmes = rm.getAllAuthorized(); if (rmes != null) { int length = rmes.getLength(); if (length > 0) { for (int curEntry = 0; curEntry < length; curEntry++) { RateMatrixEntry rme = rmes.getEntry(curEntry); //process rate matrix entry } rm.save(); } } rm.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); RateMatrixEntries rmes = rm.getAllProposed(); if (rmes != null) { int length = rmes.getLength(); if (length > 0) { for (int curEntry = 0; curEntry < length; curEntry++) { RateMatrixEntry rme = rmes.getEntry(curEntry); //process rate matrix entry } rm.save(); } } rm.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); rm.authorizeAll(); RateMatrixLinkedAccounts rmlas = rm.retrieveLinkedAccounts(); rm.saveWithPropagation(rmlas); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); rm.authorizeAll(); rm.saveWithPropagation(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RateMatrix rm = RateMatrix.retrieveByName("existingMatrixName"); rm.authorizeAll(); rm.save(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { RateMatrix rm = RateMatrix.retrieveByName("Matrix Name"); } catch (OException ex) { } } }
```

```java
//this method is not meant to be called directly. Instead, use the "destroy" instance method
```

## Provenance

Embedded pages: `RateMatrix.html`, `RateMatrix_1.html`
