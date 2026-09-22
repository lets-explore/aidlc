# PortfolioToPortfolioGroup

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class PortfolioToPortfolioGroup extends java.lang.Object`

This class provides functionality for dealing with reference data such as portfolios and portfolio groups.

## Constructors

### `PortfolioToPortfolioGroup`

```java
public PortfolioToPortfolioGroup()
```

No description documented.

## Methods

### `getPortfolioGroupProposals`

```java
public static Table getPortfolioGroupProposals() throws OException
```

No description documented.

**Throws**
- OException

### `getPortfolioGroupProposals`

```java
public static Table getPortfolioGroupProposals(int portfolio_id) throws OException
```

Returns a table with the pending portfolio to portfolio group proposals. The returned table has the schema: portfolio_id(I), portfolio_group_id(I), olf_current(I), olf_proposed(I), olf_approve(I), olf_deny(I) MINIMUM_SYSTEM_VERSION: V22

**Returns:** Returns table on success and NULL on failure. This table should be disposed by the caller.

**Throws**
- OException - Throws OException if table is not created, or if two step verification is not enabled.

**AvsFunction:** SCRIPT_GetPortfolioGroupProposals

**Example:** package com.custom.test; import com.olf.openjvs.*; public class PortfolioGroupTest implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); int portfolio_id = argt.getIntN("portfolio_id", 1); Table proposals = PortfolioToPortfolioGroup.getPortfolioGroupProposals(portfolio_id); proposals.setColValInt("olf_approve", 1); //approve all of them proposals.dispose(); } }

### `applyPortfolioGroupProposals`

```java
public static OLF_RETURN_CODE applyPortfolioGroupProposals( Table portfolioGroupProposalTable) throws OException
```

Takes a table with the pending portfolio to portfolio group proposals created by PortfolioToPortfolioGroup.getPortfolioGroupProposals, which has the schema: portfolio_id(I), portfolio_group_id(I), olf_current(I), olf_proposed(I), olf_approve(I), olf_deny(I). The proposals are applied if they are approved, or discarded if they are denyed. ASSOCIATED_GUI_PROCESS: Two Step Verification Portfolio Group Editor MINIMUM_SYSTEM_VERSION: V22 SECURITY: 49107 - Porfolio Group amendment 49108 - self authorize a portfolio group amendment

**Returns:** Returns OLF_RETURN_CODE to indicate the status.

**Throws**
- OException - Throws OException if table is not valid, or if two step verification is not enabled.

**AvsFunction:** SCRIPT_ApplyPortfolioGroupProposals

**Example:** package com.custom.test; import com.olf.openjvs.*; public class PortfolioGroupTest implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); int portfolio_id = 0; Table proposals = null; try { proposals = PortfolioToPortfolioGroup.getPortfolioGroupProposals(portfolio_id); proposals.setColValInt("olf_approve", 1); //approve all of them PortfolioToPortfolioGroup.applyPortfolioGroupProposals(proposals); } catch(OException oex) { OConsole.print(oex.getMessage()); } finally { if(proposals != null) proposals.dispose(); } } }

### `linkPortfolioToPortfolioGroup`

```java
public static int linkPortfolioToPortfolioGroup(int portfolio_id, int portfolio_group_id) throws OException
```

This is the same method as Ref.linkPortfolioToPortfolioGroup. This method can't be used when two step verification is enabled. MINIMUM_SYSTEM_VERSION: V22

**Parameters**
- portfolio_id -
- portfolio_group_id -

**Throws**
- OException

**AvsFunction:** SCRIPT_REF_LinkPortfolioToPortfolioGroup

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = PortfolioToPortfolioGroup.linkPortfolioToPortfolioGroup(20008, 20312); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ SQLHandle ssql = DBMaint.ssqlNew(); OConsole.oprint(DBMaint.retrieveErrorInfo(ssql, retval, "\nLinking Portfolio to Portfolio Group has failed !" )); } } }

### `unlinkPortfolioFromPortfolioGroup`

```java
public static int unlinkPortfolioFromPortfolioGroup(int portfolio_id, int portfolio_group_id) throws OException
```

This is the same method as Ref.unlinkPortfolioFromParty. This method can't be used when two step verification is enabled. MINIMUM_SYSTEM_VERSION: V22

**Parameters**
- portfolio_id -
- portfolio_group_id -

**Throws**
- OException

**AvsFunction:** SCRIPT_REF_UnlinkPortfolioFromPortfolioGroup

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing portfolio_id=20008, existing portfolio_group_id=20312 retval = PortfolioToPortfolioGroup.unlinkPortfolioFromPortfolioGroup(20008, 20312); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nUnlink Portfolio From Portfolio Group has failed!")); } } }

### `createPortfolioToPortfolioGroupProposalTable`

```java
public static Table createPortfolioToPortfolioGroupProposalTable() throws OException
```

Creates a table to be used for adding portfolio to protfolio group proposals. MINIMUM_SYSTEM_VERSION: V22

**Returns:** Returns table on success and NULL on failure. This table should be free by the caller.

**Throws**
- OException - Throws OException if table is not created.

**AvsFunction:** PortfolioGroups_CreateChangeProposalTable

**Example:** package com.custom.test; import com.olf.openjvs.*; public class PortfolioTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table proposals = Ref.createPortfolioToPortfolioGroupProposalTable(); PortfolioToPortfolioGroup.addProposalToLinkPortfolioToPortfolioGroup(proposals, 20146, 20003); PortfolioToPortfolioGroup.addProposalToUnlinkPortfolioFromPortfolioGroup(proposals, 20146, 20006); PortfolioToPortfolioGroup.savePortfolioToPortfolioGroupProposals(proposals); proposals.destroy(); } }

### `addProposalToLinkPortfolioToPortfolioGroup`

```java
public static OLF_RETURN_CODE addProposalToLinkPortfolioToPortfolioGroup( Table proposal_table, int portfolio_id, int portfolio_group_id) throws OException
```

Adds a proposal to link portfolio to portfolio group to the proposal_table. The proposal_table should be created using createPortfolioToPortfolioGroupProposalTable and savePortfolioToPortfolioGroupProposals should be used to save them to the system. MINIMUM_SYSTEM_VERSION: V22

**Parameters**
- proposal_table - should be created using createPortfolioToPortfolioGroupProposalTable.
- portfolio_id - portfolio id to be linked
- portfolio_group_id - portfolio group id to be linked

**Returns:** Returns OLF_RETURN_CODE to indicate the status.

**Throws**
- OException - Throws OException if the parameters are invalid, or if two step verification is not enabled.

**AvsFunction:** SCRIPT_AddProposalToLinkPortfolioToPortfolioGroup

**Example:** package com.custom.test; import com.olf.openjvs.*; public class PortfolioTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table proposals = PorfolioGroup.createPortfolioToPortfolioGroupProposalTable(); PorfolioGroup.addProposalToLinkPortfolioToPortfolioGroup(proposals, 20146, 20003); PorfolioGroup.addProposalToUnlinkPortfolioFromPortfolioGroup(proposals, 20146, 20006); PorfolioGroup.savePortfolioToPortfolioGroupProposals(proposals); proposals.dispose(); } }

### `addProposalToUnlinkPortfolioFromPortfolioGroup`

```java
public static OLF_RETURN_CODE addProposalToUnlinkPortfolioFromPortfolioGroup( Table proposal_table, int portfolio_id, int portfolio_group_id) throws OException
```

Adds a proposal to unlink portfolio from portfolio group in the proposal_table. The proposal_table should be created using createPortfolioToPortfolioGroupProposalTable and savePortfolioToPortfolioGroupProposals should be used to save them to the system. MINIMUM_SYSTEM_VERSION: V22

**Parameters**
- proposal_table - should be created using createPortfolioToPortfolioGroupProposalTable
- portfolio_id - portfolio id to be unlinked
- portfolio_group_id - portfolio group id to be unlinked

**Returns:** Returns OLF_RETURN_CODE to indicate the status.

**Throws**
- OException - Throws OException if the parameters are invalid, or if two step verification is not enabled.

**AvsFunction:** SCRIPT_AddProposalToUnlinkPortfolioFromPortfolioGroup

**Example:** package com.custom.test; import com.olf.openjvs.*; public class PortfolioTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table proposals = PortfolioToPortfolioGroup.createPortfolioToPortfolioGroupProposalTable(); PortfolioToPortfolioGroup.addProposalToLinkPortfolioToPortfolioGroup(proposals, 20146, 20003); PortfolioToPortfolioGroup.addProposalToUnlinkPortfolioFromPortfolioGroup(proposals, 20146, 20006); PortfolioToPortfolioGroup.savePortfolioToPortfolioGroupProposals(proposals); proposals.dispose(); } }

### `savePortfolioToPortfolioGroupProposals`

```java
public static OLF_RETURN_CODE savePortfolioToPortfolioGroupProposals( Table proposal_table) throws OException
```

Inserts the proposals into the database. MINIMUM_SYSTEM_VERSION: V22

**Returns:** Returns OLF_RETURN_CODE to indicate the status.

**Throws**
- OException - Throws OException if table fails validation.

**AvsFunction:** SCRIPT_PortfolioGroups_ProposeChanges

**Example:** package com.custom.test; import com.olf.openjvs.*; public class PortfolioTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table proposals = PortfolioToPortfolioGroup.createPortfolioToPortfolioGroupProposalTable(); PortfolioToPortfolioGroup.addProposalToLinkPortfolioToPortfolioGroup(proposals, 20146, 20003); PortfolioToPortfolioGroup.addProposalToUnlinkPortfolioFromPortfolioGroup(proposals, 20146, 20006); PortfolioToPortfolioGroup.savePortfolioToPortfolioGroupProposals(proposals); proposals.dispose(); } }

### `createPortfolioToPortfolioGroupApprovalTable`

```java
public static Table createPortfolioToPortfolioGroupApprovalTable() throws OException
```

Creates a table to be used for approving or denying portfolio to protfolio group proposals. MINIMUM_SYSTEM_VERSION: V22

**Returns:** Returns table on success and NULL on failure. This table should be disposed by the caller.

**Throws**
- OException - Throws OException if table is not created.

**AvsFunction:** PortfolioGroups_CreateApprovalProposalTable

**Example:** package com.custom.test; import com.olf.openjvs.*; public class PortfolioGroupTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table approvals = PortfolioToPortfolioGroup.createPortfolioToPortfolioGroupApprovalTable(); PortfolioToPortfolioGroup.approveProposalForPortfolioAndPortfolioGroup(approvals, 20146, 20003); PortfolioToPortfolioGroup.denyProposalForPortfolioAndPortfolioGroup(approvals, 20146, 20006); PortfolioToPortfolioGroup.savePortfolioToPortfolioGroupApprovals(approvals); approvals.dispose(); } }

### `approveProposalForPortfolioAndPortfolioGroup`

```java
public static OLF_RETURN_CODE approveProposalForPortfolioAndPortfolioGroup( Table approval_table, int portfolio_id, int portfolio_group_id) throws OException
```

Adds approval to the approval_table for proposal between portfolio and portfolio group. The approval_table should be created using createPortfolioToPortfolioGroupApprovalTable and savePortfolioToPortfolioGroupApprovals should be used to save them to the system. MINIMUM_SYSTEM_VERSION: V22

**Parameters**
- approval_table - should be created using createPortfolioToPortfolioGroupApprovalTable
- portfolio_id - portfolio id to be approved
- portfolio_group_id - portfolio group id to be approved

**Returns:** Returns OLF_RETURN_CODE to indicate the status.

**Throws**
- OException - Throws OException if the parameters are invalid, or if two step verification is not enabled.

**AvsFunction:** PortfolioGroups_AddApproveProposal

**Example:** package com.custom.test; import com.olf.openjvs.*; public class PortfolioGroupTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table approvals = PortfolioToPortfolioGroup.createPortfolioToPortfolioGroupApprovalTable(); PortfolioToPortfolioGroup.approveProposalForPortfolioAndPortfolioGroup(approvals, 20146, 20003); PortfolioToPortfolioGroup.denyProposalForPortfolioAndPortfolioGroup(approvals, 20146, 20006); PortfolioToPortfolioGroup.savePortfolioToPortfolioGroupApprovals(approvals); approvals.dispose(); } }

### `denyProposalForPortfolioAndPortfolioGroup`

```java
public static OLF_RETURN_CODE denyProposalForPortfolioAndPortfolioGroup( Table approval_table, int portfolio_id, int portfolio_group_id) throws OException
```

Adds denial to the approval_table for proposal between portfolio and portfolio group. The approval_table should be created using createPortfolioToPortfolioGroupApprovalTable and savePortfolioToPortfolioGroupApprovals should be used to save them to the system. MINIMUM_SYSTEM_VERSION: V22

**Parameters**
- approval_table - should be created using createPortfolioToPortfolioGroupApprovalTable
- portfolio_id - portfolio id to be denied
- portfolio_group_id - portfolio group id to be denied

**Returns:** Returns OLF_RETURN_CODE to indicate the status.

**Throws**
- OException - Throws OException if the parameters are invalid, or if two step verification is not enabled.

**AvsFunction:** PortfolioGroups_AddDenyProposal

**Example:** package com.custom.test; import com.olf.openjvs.*; public class PortfolioGroupTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table approvals = PortfolioToPortfolioGroup.createPortfolioToPortfolioGroupApprovalTable(); PortfolioToPortfolioGroup.approveProposalForPortfolioAndPortfolioGroup(approvals, 20146, 20003); PortfolioToPortfolioGroup.denyProposalForPortfolioAndPortfolioGroup(approvals, 20146, 20006); PortfolioToPortfolioGroup.savePortfolioToPortfolioGroupApprovals(approvals); approvals.dispose(); } }

### `savePortfolioToPortfolioGroupApprovals`

```java
public static OLF_RETURN_CODE savePortfolioToPortfolioGroupApprovals( Table approval_table) throws OException
```

Applies the portfolio to portfolio group proposal approvals in the approval_table to the database. The approval_table should be created using createPortfolioToPortfolioGroupApprovalTable and approveProposalForPortfolioAndPortfolioGroup or denyProposalForPortfolioAndPortfolioGroup should be used to add approvals to the table. ASSOCIATED_GUI_PROCESS: Two Step Verification Portfolio Group Editor MINIMUM_SYSTEM_VERSION: V22 SECURITY: 49107 - Porfolio Group amendment 49108 - self authorize a portfolio group amendment

**Parameters**
- approval_table - should be created using createPortfolioToPortfolioGroupApprovalTable

**Returns:** Returns OLF_RETURN_CODE to indicate the status.

**Throws**
- OException - Throws OException if the parameters are invalid, or if two step verification is not enabled.

**AvsFunction:** PortfolioGroups_ProcessApprovals

**Example:** package com.custom.test; import com.olf.openjvs.*; public class PortfolioGroupTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table approvals = PortfolioToPortfolioGroup.createPortfolioToPortfolioGroupApprovalTable(); PortfolioToPortfolioGroup.approveProposalForPortfolioAndPortfolioGroup(approvals, 20146, 20003); PortfolioToPortfolioGroup.denyProposalForPortfolioAndPortfolioGroup(approvals, 20146, 20006); PortfolioToPortfolioGroup.savePortfolioToPortfolioGroupApprovals(approvals); approvals.dispose(); } }

## Source examples

```java
package com.custom.test; import com.olf.openjvs.*; public class PortfolioGroupTest implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); int portfolio_id = argt.getIntN("portfolio_id", 1); Table proposals = PortfolioToPortfolioGroup.getPortfolioGroupProposals(portfolio_id); proposals.setColValInt("olf_approve", 1); //approve all of them proposals.dispose(); } }
```

```java
package com.custom.test; import com.olf.openjvs.*; public class PortfolioGroupTest implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); int portfolio_id = 0; Table proposals = null; try { proposals = PortfolioToPortfolioGroup.getPortfolioGroupProposals(portfolio_id); proposals.setColValInt("olf_approve", 1); //approve all of them PortfolioToPortfolioGroup.applyPortfolioGroupProposals(proposals); } catch(OException oex) { OConsole.print(oex.getMessage()); } finally { if(proposals != null) proposals.dispose(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = PortfolioToPortfolioGroup.linkPortfolioToPortfolioGroup(20008, 20312); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ SQLHandle ssql = DBMaint.ssqlNew(); OConsole.oprint(DBMaint.retrieveErrorInfo(ssql, retval, "\nLinking Portfolio to Portfolio Group has failed !" )); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing portfolio_id=20008, existing portfolio_group_id=20312 retval = PortfolioToPortfolioGroup.unlinkPortfolioFromPortfolioGroup(20008, 20312); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nUnlink Portfolio From Portfolio Group has failed!")); } } }
```

```java
package com.custom.test; import com.olf.openjvs.*; public class PortfolioTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table proposals = Ref.createPortfolioToPortfolioGroupProposalTable(); PortfolioToPortfolioGroup.addProposalToLinkPortfolioToPortfolioGroup(proposals, 20146, 20003); PortfolioToPortfolioGroup.addProposalToUnlinkPortfolioFromPortfolioGroup(proposals, 20146, 20006); PortfolioToPortfolioGroup.savePortfolioToPortfolioGroupProposals(proposals); proposals.destroy(); } }
```

```java
package com.custom.test; import com.olf.openjvs.*; public class PortfolioTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table proposals = PorfolioGroup.createPortfolioToPortfolioGroupProposalTable(); PorfolioGroup.addProposalToLinkPortfolioToPortfolioGroup(proposals, 20146, 20003); PorfolioGroup.addProposalToUnlinkPortfolioFromPortfolioGroup(proposals, 20146, 20006); PorfolioGroup.savePortfolioToPortfolioGroupProposals(proposals); proposals.dispose(); } }
```

```java
package com.custom.test; import com.olf.openjvs.*; public class PortfolioTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table proposals = PortfolioToPortfolioGroup.createPortfolioToPortfolioGroupProposalTable(); PortfolioToPortfolioGroup.addProposalToLinkPortfolioToPortfolioGroup(proposals, 20146, 20003); PortfolioToPortfolioGroup.addProposalToUnlinkPortfolioFromPortfolioGroup(proposals, 20146, 20006); PortfolioToPortfolioGroup.savePortfolioToPortfolioGroupProposals(proposals); proposals.dispose(); } }
```

```java
package com.custom.test; import com.olf.openjvs.*; public class PortfolioGroupTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table approvals = PortfolioToPortfolioGroup.createPortfolioToPortfolioGroupApprovalTable(); PortfolioToPortfolioGroup.approveProposalForPortfolioAndPortfolioGroup(approvals, 20146, 20003); PortfolioToPortfolioGroup.denyProposalForPortfolioAndPortfolioGroup(approvals, 20146, 20006); PortfolioToPortfolioGroup.savePortfolioToPortfolioGroupApprovals(approvals); approvals.dispose(); } }
```

## Provenance

Embedded pages: `PortfolioToPortfolioGroup.html`, `PortfolioToPortfolioGroup_1.html`
