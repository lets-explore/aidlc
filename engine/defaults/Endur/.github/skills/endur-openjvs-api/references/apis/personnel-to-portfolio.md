# PersonnelToPortfolio

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class PersonnelToPortfolio extends java.lang.Object`

This class provides functionality for dealing with reference data such as portfolios and personnel.

## Constructors

### `PersonnelToPortfolio`

```java
public PersonnelToPortfolio()
```

No description documented.

## Methods

### `linkPersonnelToPortfolio`

```java
public static int linkPersonnelToPortfolio(int personnel_id, int portfolio_id, int portfolio_access_type) throws OException
```

This function links a PERSONNEL to a PORTFOLIO. This is the same as PersonnelToPortfolio.linkPersonnelToPortfolio MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- personnel_id -
- portfolio_id -
- portfolio_access_type -

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_APP_FAILURE -12 OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** REF_LinkPersonnelToPortfolio

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing personnel_id=20064, existing portfolio_id=20068 try { retval = PersonnelToPortfolio.linkPersonnelToPortfolio(20064, 20068, PORTFOLIO_ACCESS_TYPE.PORTFOLIO_ACCESS_TYPE_WRITE.toInt()); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nLink Personnel to Portfolio has failed!"); } } }

### `linkPortfolioToPersonnel`

```java
public static int linkPortfolioToPersonnel(int portfolio_id, int personnel_id, int portfolio_access_type) throws OException
```

This function links a PORTFOLIO to a PERSONNEL. This is the same as RefBase.linkPortfolioToPersonnel MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- portfolio_id -
- personnel_id -
- portfolio_access_type -

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_APP_FAILURE -12 OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** REF_LinkPortfolioToPersonnel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing portfolio_id=20068, existing personnel_id=20064 try { retval = PersonnelToPortfolio.linkPortfolioToPersonnel(20068, 20064, PORTFOLIO_ACCESS_TYPE.PORTFOLIO_ACCESS_TYPE_WRITE.toInt()); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nLink Portfolio to Personnel has failed!"); } } }

### `unlinkPersonnelFromPortfolio`

```java
public static int unlinkPersonnelFromPortfolio(int personnel_id, int portfolio_id) throws OException
```

This function unlinks a PERSONNEL from a PORTFOLIO. This is the same as RefBase.UnlinkPersonnelFromPortfolio MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- personnel_id -
- portfolio_id -

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_APP_FAILURE -12 OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** REF_UnlinkPersonnelFromPortfolio

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing personnel_id=20064, existing portfolio_id=20068 retval = PersonnelToPortfolio.unlinkPersonnelFromPortfolio(20064, 20068); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nUnlink Personnel From Portfolio has failed!")); } } }

### `unlinkPortfolioFromPersonnel`

```java
public static int unlinkPortfolioFromPersonnel(int portfolio_id, int personnel_id) throws OException
```

This OpenJVS function will unlink a portfolio from a personnel. This is the same as RefBase.unlinkPortfolioFromPersonnel. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- portfolio_id -
- personnel_id -

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_APP_FAILURE -12 OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** REF_UnlinkPortfolioFromPersonnel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing portfolio_id=20068, existing personnel_id=20064 retval = PersonnelToPortfolio.unlinkPortfolioFromPersonnel(20068, 20064); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nUnlink Portfolio From Personnel has failed!")); } } }

### `createPersonnelToPortfolioProposalTable`

```java
public static Table createPersonnelToPortfolioProposalTable() throws OException
```

Creates a table to be used for adding portfolio to personnel proposals. MINIMUM_SYSTEM_VERSION: V22

**Returns:** Returns table on success and NULL on failure. This table should be free by the caller.

**Throws**
- OException - Throws OException if table is not created.

**AvsFunction:** PersonnelPortfolios_CreateChangeProposalTable

**Example:** package com.custom.test; import com.olf.openjvs.*; public class PersonnelToPortfolioTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table proposals = PersonnelToPortfolio.createPersonnelToPortfolioProposalTable(); PersonnelToPortfolio.addProposalToLinkPersonnelToPortfolio(proposals, 20146, 20003); PersonnelToPortfolio.addProposalToUnlinkPersonnelFromPortfolio(proposals, 20146, 20006); PersonnelToPortfolio.savePersonnelToPortfolioProposals(proposals); proposals.destroy(); } }

### `addProposalToLinkPersonnelToPortfolio`

```java
public static OLF_RETURN_CODE addProposalToLinkPersonnelToPortfolio( Table proposal_table, int personnel_id, int portfolio_id, boolean write_access) throws OException
```

Adds a proposal to link of a personnel to a portfolio to the proposal_table. The proposal_table should be created using createPortfolioToPersonnelProposalTable and savePersonnelToPortfolioProposals should be used to save them to the system. ASSOCIATED_GUI_PROCESS: personnel editor MINIMUM_SYSTEM_VERSION: V22

**Parameters**
- proposal_table - should be created using createPortfolioToPersonnelProposalTable.
- personnel_id - personnel id to be linked
- portfolio_id - portfolio id to be linked
- write_access - boolean value if link should be with write access

**Returns:** Returns OLF_RETURN_CODE to indicate the status.

**Throws**
- OException - Throws OException if the parameters are invalid, or if two step verification is not enabled.

**AvsFunction:** PersonnelPortfolios_AddProposalToLinkPersonnelToPortfolio

**Example:** package com.custom.test; import com.olf.openjvs.*; public class PersonnelToPortfolioTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table proposals = PersonnelToPortfolio.createPersonnelToPortfolioProposalTable(); PersonnelToPortfolio.addProposalToLinkPersonnelToPortfolio(proposals, 20146, 20003); PersonnelToPortfolio.addProposalToUnlinkPersonnelFromPortfolio(proposals, 20146, 20006); PersonnelToPortfolio.savePersonnelToPortfolioProposals(proposals); proposals.destroy(); } }

### `addProposalToUnlinkPersonnelFromPortfolio`

```java
public static OLF_RETURN_CODE addProposalToUnlinkPersonnelFromPortfolio( Table proposal_table, int personnel_id, int portfolio_id) throws OException
```

Adds a proposal to unlink of a personnel from a portfolio to the proposal_table. The proposal_table should be created using createPortfolioToPersonnelProposalTable and savePersonnelToPortfolioProposals should be used to save them to the system. ASSOCIATED_GUI_PROCESS: personnel editor MINIMUM_SYSTEM_VERSION: V22

**Parameters**
- proposal_table - should be created using createPortfolioToPersonnelProposalTable.
- personnel_id - personnel id to be unlinked
- portfolio_id - portfolio id to be unlinked

**Returns:** Returns OLF_RETURN_CODE to indicate the status.

**Throws**
- OException - Throws OException if the parameters are invalid, or if two step verification is not enabled.

**AvsFunction:** PersonnelPortfolios_AddProposalToUnlinkPersonnelFromPortfolio

**Example:** package com.custom.test; import com.olf.openjvs.*; public class PortfolioTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table proposals = PorfolioGroup.createPortfolioToPortfolioGroupProposalTable(); PersonnelToPortfolio.addProposalToLinkPersonnelToPortfolio(proposals, 20146, 20003, true); PersonnelToPortfolio.addProposalToUnlinkPersonnelFromPortfolio(proposals, 20146, 20006); PersonnelToPortfolio.savePersonnelToPortfolioProposals(proposals); proposals.dispose(); } }

### `savePersonnelToPortfolioProposals`

```java
public static OLF_RETURN_CODE savePersonnelToPortfolioProposals( Table proposal_table) throws OException
```

Inserts the proposals into the database. ASSOCIATED_GUI_PROCESS: The personnel editor MINIMUM_SYSTEM_VERSION: V22

**Returns:** Returns OLF_RETURN_CODE to indicate the status.

**Throws**
- OException - Throws OException if table fails validation.

**AvsFunction:** PersonnelPortfolios_ProposeChanges

**Example:** package com.custom.test; import com.olf.openjvs.*; public class PersonnelToPortfolioTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table proposals = PersonnelToPortfolio.createPersonnelToPortfolioProposalTable(); PersonnelToPortfolio.addProposalToLinkPersonnelToPortfolio(proposals, 20146, 20003); PersonnelToPortfolio.addProposalToUnlinkPersonnelFromPortfolio(proposals, 20146, 20006); PersonnelToPortfolio.savePersonnelToPortfolioProposals(proposals); proposals.destroy(); } }

### `createPersonnelToPortfolioApprovalTable`

```java
public static Table createPersonnelToPortfolioApprovalTable() throws OException
```

Creates a table to be used for approving or denying personnel to protfolio proposals. MINIMUM_SYSTEM_VERSION: V22

**Returns:** Returns table on success and NULL on failure. This table should be disposed by the caller.

**Throws**
- OException - Throws OException if table is not created.

**AvsFunction:** PersonnelPortfolios_CreateApprovalProposalTable

**Example:** package com.custom.test; import com.olf.openjvs.*; public class PersonnelPortfolioTest implements IScript { implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table approvals = PersonnelToPortfolio.createPersonnelToPortfolioApprovalTable(); PersonnelToPortfolio.approveProposalForPersonnelAndPortfolio(approvals, 20146, 20003); PersonnelToPortfolio.denyProposalForPersonnelAndPortfolio(approvals, 20146, 20006); PersonnelToPortfolio.savePersonnelToPortfolioApprovals(approvals); approvals.dispose(); } }

### `approveProposalForPersonnelAndPortfolio`

```java
public static OLF_RETURN_CODE approveProposalForPersonnelAndPortfolio( Table approval_proposal_table, int personnel_id, int portfolio_id) throws OException
```

Adds an approval to the approval_proposal_table for a proposal between personnel and portfolio. The approval_proposal_table should be created using createPersonnelToPortfolioApprovalTable and savePersonnelToPortfolioApprovals should be used to save them to the system. MINIMUM_SYSTEM_VERSION: V22

**Parameters**
- approval_proposal_table - should be created using createPersonnelToPortfolioApprovalTable
- personnel_id - personnel id to be approved
- portfolio_id - portfolio id to be approved

**Returns:** Returns OLF_RETURN_CODE to indicate the status.

**Throws**
- OException - Throws OException if the parameters are invalid.

**AvsFunction:** PersonnelPortfolios_AddApproveProposal

**Example:** package com.custom.test; import com.olf.openjvs.*; public class PortfolioGroupTest implements IScript { @Override public class PersonnelPortfolioTest implements IScript { implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table approvals = PersonnelToPortfolio.createPersonnelToPortfolioApprovalTable(); PersonnelToPortfolio.approveProposalForPersonnelAndPortfolio(approvals, 20146, 20003); PersonnelToPortfolio.denyProposalForPersonnelAndPortfolio(approvals, 20146, 20006); PersonnelToPortfolio.savePersonnelToPortfolioApprovals(approvals); approvals.dispose(); } }

### `denyProposalForPersonnelAndPortfolio`

```java
public static OLF_RETURN_CODE denyProposalForPersonnelAndPortfolio( Table approval_proposal_table, int personnel_id, int portfolio_id) throws OException
```

Adds a denial to the approval_proposal_table for a proposal between portfolio and portfolio group. The approval_proposal_table should be created using createPersonnelToPortfolioApprovalTable and savePersonnelToPortfolioApprovals should be used to save them to the system. MINIMUM_SYSTEM_VERSION: V22

**Parameters**
- approval_proposal_table - should be created using createPersonnelToPortfolioApprovalTable
- personnel_id - personnel id to be denied
- portfolio_id - portfolio id to be denied

**Returns:** Returns OLF_RETURN_CODE to indicate the status.

**Throws**
- OException - Throws OException if the parameters are invalid.

**AvsFunction:** PersonnelPortfolios_AddDenyProposal

**Example:** package com.custom.test; import com.olf.openjvs.*; public class PersonnelPortfolioTest implements IScript { implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table approvals = PersonnelToPortfolio.createPersonnelToPortfolioApprovalTable(); PersonnelToPortfolio.approveProposalForPersonnelAndPortfolio(approvals, 20146, 20003); PersonnelToPortfolio.denyProposalForPersonnelAndPortfolio(approvals, 20146, 20006); PersonnelToPortfolio.savePersonnelToPortfolioApprovals(approvals); approvals.dispose(); } }

### `savePersonnelToPortfolioApprovals`

```java
public static OLF_RETURN_CODE savePersonnelToPortfolioApprovals( Table approval_table) throws OException
```

Applies the personnel to portfolio proposals in the approval_table to the database. The approval_table should be created using createPersonnelToPortfolioApprovalTable and approveProposalForPersonnelAndPortfolio or denyProposalForPersonnelAndPortfolio should be used to add approvals or denials to the table. ASSOCIATED_GUI_PROCESS: Two Step Verification Portfolio Group Editor MINIMUM_SYSTEM_VERSION: V22 SECURITY: 1243 - Change Personnel Portfolios 1235 - Save Personnel Changes 49110 - Authorize Personnel Portfolios

**Parameters**
- approval_table - should be created using createPortfolioToPortfolioGroupApprovalTable

**Returns:** Returns OLF_RETURN_CODE to indicate the status.

**Throws**
- OException - Throws OException if the parameters are invalid, or if two step verification is not enabled.

**AvsFunction:** PersonnelPortfolios_ProcessApprovals

**Example:** package com.custom.test; import com.olf.openjvs.*; public class PortfolioGroupTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table approvals = PersonnelToPortfolio.createPersonnelToPortfolioApprovalTable(); PersonnelToPortfolio.approveProposalForPersonnelAndPortfolio(approvals, 20146, 20003); PersonnelToPortfolio.denyProposalForPersonnelAndPortfolio(approvals, 20146, 20006); PersonnelToPortfolio.savePersonnelToPortfolioApprovals(approvals); approvals.dispose(); } }

### `getPersonnelPortfolioProposals`

```java
public static Table getPersonnelPortfolioProposals() throws OException
```

No description documented.

**Throws**
- OException

### `getPersonnelPortfolioProposals`

```java
public static Table getPersonnelPortfolioProposals(int personnel_id) throws OException
```

Returns a table with the pending personnal to portfolio proposals. The returned table has the schema: personnel_id(I), portfolio_id(I), olf_current(I), olf_proposed(I), olf_approve(I), olf_deny(I) MINIMUM_SYSTEM_VERSION: V22

**Parameters**
- personnel_id - personnel id whose proposals should be returned. If zero is specified, all proposals will be returned

**Returns:** Returns table on success and NULL on failure. This table should be disposed by the caller.

**Throws**
- OException - Throws OException if table is not created, or if two step verification is not enabled.

**AvsFunction:** SCRIPT_GetPersonnelPortfolioProposals

**Example:** package com.custom.test; import com.olf.openjvs.*; public class PersonnelPortfolioTest implements IScript { @Override public void execute(IContainerContext context) throws OException { Table proposals = null; try { int personnel_id = int personnel_id = Ref.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, "administrator"); Table proposals = PersonnelToPortfolio.getPersonnelPortfolioProposals(personnel_id); proposals.setColValInt("olf_approve", 1); //approve all of them PersonnelToPortfolio.applyPersonnelPortfolioProposals(proposals); } catch(OException oex) { OConsole.print(oex.getMessage()); } finally { if(proposals != null) proposals.dispose(); } } }

### `applyPersonnelPortfolioProposals`

```java
public static OLF_RETURN_CODE applyPersonnelPortfolioProposals( Table personnelPortfolioProposalTable) throws OException
```

Takes a table with the pending personnel to portfolio link proposals created by PersonnelToPortfolio.getPersonnelPortfolioProposals, which has the schema: personnel_id(I), portfolio_id(I), olf_current(I), olf_proposed(I), olf_approve(I), olf_deny(I). The proposals are applied if they are approved, or discarded if they are denyed. ASSOCIATED_GUI_PROCESS: Two Step Verification Portfolio Editor MINIMUM_SYSTEM_VERSION: V22 SECURITY: 1243 - Change Personnel Portfolios 1235 - Save Personnel Changes 49110 - Authorize Personnel Portfolios

**Returns:** Returns OLF_RETURN_CODE to indicate the status.

**Throws**
- OException - Throws OException if table is not valid, or if two step verification is not enabled.

**AvsFunction:** SCRIPT_ApplyPersonnelPortfolioProposals

**Example:** package com.custom.test; import com.olf.openjvs.*; public class PersonnelPortfolioTest implements IScript { @Override public void execute(IContainerContext context) throws OException { Table proposals = null; try { int personnel_id = int personnel_id = Ref.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, "administrator"); Table proposals = PersonnelToPortfolio.getPersonnelPortfolioProposals(personnel_id); proposals.setColValInt("olf_approve", 1); //approve all of them PersonnelToPortfolio.applyPersonnelPortfolioProposals(proposals); } catch(OException oex) { OConsole.print(oex.getMessage()); } finally { if(proposals != null) proposals.dispose(); } } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing personnel_id=20064, existing portfolio_id=20068 try { retval = PersonnelToPortfolio.linkPersonnelToPortfolio(20064, 20068, PORTFOLIO_ACCESS_TYPE.PORTFOLIO_ACCESS_TYPE_WRITE.toInt()); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nLink Personnel to Portfolio has failed!"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing portfolio_id=20068, existing personnel_id=20064 try { retval = PersonnelToPortfolio.linkPortfolioToPersonnel(20068, 20064, PORTFOLIO_ACCESS_TYPE.PORTFOLIO_ACCESS_TYPE_WRITE.toInt()); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nLink Portfolio to Personnel has failed!"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing personnel_id=20064, existing portfolio_id=20068 retval = PersonnelToPortfolio.unlinkPersonnelFromPortfolio(20064, 20068); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nUnlink Personnel From Portfolio has failed!")); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing portfolio_id=20068, existing personnel_id=20064 retval = PersonnelToPortfolio.unlinkPortfolioFromPersonnel(20068, 20064); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nUnlink Portfolio From Personnel has failed!")); } } }
```

```java
package com.custom.test; import com.olf.openjvs.*; public class PersonnelToPortfolioTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table proposals = PersonnelToPortfolio.createPersonnelToPortfolioProposalTable(); PersonnelToPortfolio.addProposalToLinkPersonnelToPortfolio(proposals, 20146, 20003); PersonnelToPortfolio.addProposalToUnlinkPersonnelFromPortfolio(proposals, 20146, 20006); PersonnelToPortfolio.savePersonnelToPortfolioProposals(proposals); proposals.destroy(); } }
```

```java
package com.custom.test; import com.olf.openjvs.*; public class PortfolioTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table proposals = PorfolioGroup.createPortfolioToPortfolioGroupProposalTable(); PersonnelToPortfolio.addProposalToLinkPersonnelToPortfolio(proposals, 20146, 20003, true); PersonnelToPortfolio.addProposalToUnlinkPersonnelFromPortfolio(proposals, 20146, 20006); PersonnelToPortfolio.savePersonnelToPortfolioProposals(proposals); proposals.dispose(); } }
```

```java
package com.custom.test; import com.olf.openjvs.*; public class PersonnelPortfolioTest implements IScript { implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table approvals = PersonnelToPortfolio.createPersonnelToPortfolioApprovalTable(); PersonnelToPortfolio.approveProposalForPersonnelAndPortfolio(approvals, 20146, 20003); PersonnelToPortfolio.denyProposalForPersonnelAndPortfolio(approvals, 20146, 20006); PersonnelToPortfolio.savePersonnelToPortfolioApprovals(approvals); approvals.dispose(); } }
```

```java
package com.custom.test; import com.olf.openjvs.*; public class PortfolioGroupTest implements IScript { @Override public class PersonnelPortfolioTest implements IScript { implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table approvals = PersonnelToPortfolio.createPersonnelToPortfolioApprovalTable(); PersonnelToPortfolio.approveProposalForPersonnelAndPortfolio(approvals, 20146, 20003); PersonnelToPortfolio.denyProposalForPersonnelAndPortfolio(approvals, 20146, 20006); PersonnelToPortfolio.savePersonnelToPortfolioApprovals(approvals); approvals.dispose(); } }
```

```java
package com.custom.test; import com.olf.openjvs.*; public class PortfolioGroupTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table approvals = PersonnelToPortfolio.createPersonnelToPortfolioApprovalTable(); PersonnelToPortfolio.approveProposalForPersonnelAndPortfolio(approvals, 20146, 20003); PersonnelToPortfolio.denyProposalForPersonnelAndPortfolio(approvals, 20146, 20006); PersonnelToPortfolio.savePersonnelToPortfolioApprovals(approvals); approvals.dispose(); } }
```

```java
package com.custom.test; import com.olf.openjvs.*; public class PersonnelPortfolioTest implements IScript { @Override public void execute(IContainerContext context) throws OException { Table proposals = null; try { int personnel_id = int personnel_id = Ref.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, "administrator"); Table proposals = PersonnelToPortfolio.getPersonnelPortfolioProposals(personnel_id); proposals.setColValInt("olf_approve", 1); //approve all of them PersonnelToPortfolio.applyPersonnelPortfolioProposals(proposals); } catch(OException oex) { OConsole.print(oex.getMessage()); } finally { if(proposals != null) proposals.dispose(); } } }
```

## Provenance

Embedded pages: `PersonnelToPortfolio.html`, `PersonnelToPortfolio_1.html`
