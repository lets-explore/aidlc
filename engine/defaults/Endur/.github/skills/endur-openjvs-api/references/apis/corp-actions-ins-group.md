# CorpActionsInsGroup

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class CorpActionsInsGroup extends OIntPtr`

This class provides functionality for dealing with Corporate Actions Instrument Group objects

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static CorpActionsInsGroup wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `getInsData`

```java
public Instrument getInsData() throws OException
```

Retrieves the Instrument Object associated with this Corporate Actions Instrument Group. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** Success: The InsData Associated with this CorpActionsInsGroup. Failure: NULL

**Throws**
- OException

**AvsFunction:** INS_CORPAG_GetInsData

**Example:** package com.customer.test1; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleCorpActionsInsGroupScript implements IScript { public void execute(IContainerContext context) throws OException { // These Should be Retrieved from the Corporate Action int insNum; int childInsNum; double childMultiplier; int corporateActionId; InsData ins = null; try { ins = Instrument.retrieve(insNum); CorpActionsInsGroup cag = ins.getCorpActionsInsGroup(); // NOTE: This is not needed here, as it will be the same InsData, but // shown here as an example. ins = cag.getInsData(); // NOTE: Normally you would not destroy the list, but instead empty it. // i.e. - // if ( cag == null ) // cag = ins.newCorpActionsInsGroup(); // cag.empty(); if ( cag != null ) cag.destroy(); // This will be destroyed with 'ins' cag = ins.newCorpActionsInsGroup(); cag.empty(); // This will validate and add the child to the Group // NOTE: validateUniqueness() and validateInsType() are actually called during addChild() and are shown here for completeness. cag.validateUniqueness(childInsNum); cag.validateInsType(childInsNum); cag.addChild(childInsNum, childMultiplier, corporateActionId); // This will be destroyed with 'cag' InsData childIns = cag.getChildIns(childInsNum); childIns.prepareForPricing(); // More Dummy Data to show removal of child from the Group // NOTE: childInsNum should be Updated from the Corporate Action cag.removeChild(childInsNum); // Save the Changes to the Database cag.save(); } catch (OException e) { OConsole.oprint("SampleScript Failed:\n" + e.getMessage() + "\n"); } // Clean Up Memory if ( ins != null ) ins.destroy(); } }

### `getNumChildren`

```java
public int getNumChildren() throws OException
```

Gets the Number of Children Attached to this Corporate Actions Instrument Group. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** Success: The Number of Children Attached to this Corporate Actions Instrument Group.

**Throws**
- OException

**AvsFunction:** INS_CORPAG_GetNumChildren

**Example:** package com.customer.test1; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleCorpActionsInsGroupScript implements IScript { public void execute(IContainerContext context) throws OException { // These Should be Retrieved from the Corporate Action int insNum; int childInsNum; double childMultiplier; int corporateActionId; InsData ins = null; try { ins = Instrument.retrieve(insNum); CorpActionsInsGroup cag = ins.getCorpActionsInsGroup(); // NOTE: Normally you would not destroy the list, but instead empty it. // i.e. - // if ( cag == null ) // cag = ins.newCorpActionsInsGroup(); // cag.empty(); if ( cag != null ) cag.destroy(); // This will be destroyed with 'ins' cag = ins.newCorpActionsInsGroup(); cag.empty(); // This will validate and add the child to the Group // NOTE: validateUniqueness() and validateInsType() are actually called during addChild() and are shown here for completeness. cag.validateUniqueness(childInsNum); cag.validateInsType(childInsNum); cag.addChild(childInsNum, childMultiplier, corporateActionId); // This will be destroyed with 'cag' InsData childIns = cag.getChildIns(childInsNum); childIns.prepareForPricing(); // More Dummy Data to show removal of child from the Group // NOTE: childInsNum should be Updated from the Corporate Action cag.removeChild(childInsNum); // Save the Changes to the Database cag.save(); } catch (OException e) { OConsole.oprint("SampleScript Failed:\n" + e.getMessage() + "\n"); } // Clean Up Memory if ( ins != null ) ins.destroy(); } }

### `destroy`

```java
public void destroy() throws OException
```

Destroys the Memory for the Corporate Actions Instrument Group on this Ins. NOTE: This will automatically be destroyed when you destroy the Ins. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_CORPAG_Destroy

**Example:** package com.customer.test1; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleCorpActionsInsGroupScript implements IScript { public void execute(IContainerContext context) throws OException { // These Should be Retrieved from the Corporate Action int insNum; int childInsNum; double childMultiplier; int corporateActionId; InsData ins = null; try { ins = Instrument.retrieve(insNum); CorpActionsInsGroup cag = ins.getCorpActionsInsGroup(); // NOTE: Normally you would not destroy the list, but instead empty it. // i.e. - // if ( cag == null ) // cag = ins.newCorpActionsInsGroup(); // cag.empty(); if ( cag != null ) cag.destroy(); // This will be destroyed with 'ins' cag = ins.newCorpActionsInsGroup(); cag.empty(); // This will validate and add the child to the Group // NOTE: validateUniqueness() and validateInsType() are actually called during addChild() and are shown here for completeness. cag.validateUniqueness(childInsNum); cag.validateInsType(childInsNum); cag.addChild(childInsNum, childMultiplier, corporateActionId); // This will be destroyed with 'cag' InsData childIns = cag.getChildIns(childInsNum); childIns.prepareForPricing(); // More Dummy Data to show removal of child from the Group // NOTE: childInsNum should be Updated from the Corporate Action cag.removeChild(childInsNum); // Save the Changes to the Database cag.save(); } catch (OException e) { OConsole.oprint("SampleScript Failed:\n" + e.getMessage() + "\n"); } // Clean Up Memory if ( ins != null ) ins.destroy(); } }

### `empty`

```java
public void empty() throws OException
```

Clears all Entries in the Corporate Actions Instrument Group on this Ins. NOTE: This does not necessarily destroy the memory. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_CORPAG_Empty

**Example:** package com.customer.test1; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleCorpActionsInsGroupScript implements IScript { public void execute(IContainerContext context) throws OException { // These Should be Retrieved from the Corporate Action int insNum; int childInsNum; double childMultiplier; int corporateActionId; InsData ins = null; try { ins = Instrument.retrieve(insNum); CorpActionsInsGroup cag = ins.getCorpActionsInsGroup(); // NOTE: Normally you would not destroy the list, but instead empty it. // i.e. - // if ( cag == null ) // cag = ins.newCorpActionsInsGroup(); // cag.empty(); if ( cag != null ) cag.destroy(); // This will be destroyed with 'ins' cag = ins.newCorpActionsInsGroup(); cag.empty(); // This will validate and add the child to the Group // NOTE: validateUniqueness() and validateInsType() are actually called during addChild() and are shown here for completeness. cag.validateUniqueness(childInsNum); cag.validateInsType(childInsNum); cag.addChild(childInsNum, childMultiplier, corporateActionId); // This will be destroyed with 'cag' InsData childIns = cag.getChildIns(childInsNum); childIns.prepareForPricing(); // More Dummy Data to show removal of child from the Group // NOTE: childInsNum should be Updated from the Corporate Action cag.removeChild(childInsNum); // Save the Changes to the Database cag.save(); } catch (OException e) { OConsole.oprint("SampleScript Failed:\n" + e.getMessage() + "\n"); } // Clean Up Memory if ( ins != null ) ins.destroy(); } }

### `validateInsType`

```java
public int validateInsType(int childInsNum) throws OException
```

Verifies the Input Child Ins meets the InsType restrictions for the Corporate Actions Instrument Group on this Ins. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- childInsNum - The Child Instrument Number that you would like to Validate.

**Returns:** Success: OLF_RETURN_SUCCEED. Failure: Anything Else

**Throws**
- OException

**AvsFunction:** INS_CORPAG_ValidateInsType

**Example:** package com.customer.test1; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleCorpActionsInsGroupScript implements IScript { public void execute(IContainerContext context) throws OException { // These Should be Retrieved from the Corporate Action int insNum; int childInsNum; double childMultiplier; int corporateActionId; InsData ins = null; try { ins = Instrument.retrieve(insNum); CorpActionsInsGroup cag = ins.getCorpActionsInsGroup(); // NOTE: Normally you would not destroy the list, but instead empty it. // i.e. - // if ( cag == null ) // cag = ins.newCorpActionsInsGroup(); // cag.empty(); if ( cag != null ) cag.destroy(); // This will be destroyed with 'ins' cag = ins.newCorpActionsInsGroup(); cag.empty(); // This will validate and add the child to the Group // NOTE: validateUniqueness() and validateInsType() are actually called during addChild() and are shown here for completeness. cag.validateUniqueness(childInsNum); cag.validateInsType(childInsNum); cag.addChild(childInsNum, childMultiplier, corporateActionId); // This will be destroyed with 'cag' InsData childIns = cag.getChildIns(childInsNum); childIns.prepareForPricing(); // More Dummy Data to show removal of child from the Group // NOTE: childInsNum should be Updated from the Corporate Action cag.removeChild(childInsNum); // Save the Changes to the Database cag.save(); } catch (OException e) { OConsole.oprint("SampleScript Failed:\n" + e.getMessage() + "\n"); } // Clean Up Memory if ( ins != null ) ins.destroy(); } }

### `validateUniqueness`

```java
public int validateUniqueness(int childInsNum) throws OException
```

Verifies the Input Child Ins is not a Child or Parent in the Corporate Actions Instrument Group on this Ins. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- childInsNum - The Child Instrument Number that you would like to Validate.

**Returns:** Success: OLF_RETURN_SUCCEED. Failure: Anything Else

**Throws**
- OException

**AvsFunction:** INS_CORPAG_ValidateUniqueness

**Example:** package com.customer.test1; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleCorpActionsInsGroupScript implements IScript { public void execute(IContainerContext context) throws OException { // These Should be Retrieved from the Corporate Action int insNum; int childInsNum; double childMultiplier; int corporateActionId; InsData ins = null; try { ins = Instrument.retrieve(insNum); CorpActionsInsGroup cag = ins.getCorpActionsInsGroup(); // NOTE: Normally you would not destroy the list, but instead empty it. // i.e. - // if ( cag == null ) // cag = ins.newCorpActionsInsGroup(); // cag.empty(); if ( cag != null ) cag.destroy(); // This will be destroyed with 'ins' cag = ins.newCorpActionsInsGroup(); cag.empty(); // This will validate and add the child to the Group // NOTE: validateUniqueness() and validateInsType() are actually called during addChild() and are shown here for completeness. cag.validateUniqueness(childInsNum); cag.validateInsType(childInsNum); cag.addChild(childInsNum, childMultiplier, corporateActionId); // This will be destroyed with 'cag' InsData childIns = cag.getChildIns(childInsNum); childIns.prepareForPricing(); // More Dummy Data to show removal of child from the Group // NOTE: childInsNum should be Updated from the Corporate Action cag.removeChild(childInsNum); // Save the Changes to the Database cag.save(); } catch (OException e) { OConsole.oprint("SampleScript Failed:\n" + e.getMessage() + "\n"); } // Clean Up Memory if ( ins != null ) ins.destroy(); } }

### `addChild`

```java
public int addChild(int childInsNum, double childMultiplier, int corpActionId) throws OException
```

Adds the Input Child Ins to the Corporate Actions Instrument Group on this Ins. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- childInsNum - The Child Instrument Number that you would like to Add.
- childMultiplier - The Multiplier that will be applied to the Price or Exercise Amount for the Child Ins.
- corpActionId - The Corporate Action Id that Created this Change to the Group.

**Returns:** Success: OLF_RETURN_SUCCEED. Failure: Anything Else

**Throws**
- OException

**AvsFunction:** INS_CORPAG_AddChild

**Example:** package com.customer.test1; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleCorpActionsInsGroupScript implements IScript { public void execute(IContainerContext context) throws OException { // These Should be Retrieved from the Corporate Action int insNum; int childInsNum; double childMultiplier; int corporateActionId; InsData ins = null; try { ins = Instrument.retrieve(insNum); CorpActionsInsGroup cag = ins.getCorpActionsInsGroup(); // NOTE: Normally you would not destroy the list, but instead empty it. // i.e. - // if ( cag == null ) // cag = ins.newCorpActionsInsGroup(); // cag.empty(); if ( cag != null ) cag.destroy(); // This will be destroyed with 'ins' cag = ins.newCorpActionsInsGroup(); cag.empty(); // This will validate and add the child to the Group // NOTE: validateUniqueness() and validateInsType() are actually called during addChild() and are shown here for completeness. cag.validateUniqueness(childInsNum); cag.validateInsType(childInsNum); cag.addChild(childInsNum, childMultiplier, corporateActionId); // This will be destroyed with 'cag' InsData childIns = cag.getChildIns(childInsNum); childIns.prepareForPricing(); // More Dummy Data to show removal of child from the Group // NOTE: childInsNum should be Updated from the Corporate Action cag.removeChild(childInsNum); // Save the Changes to the Database cag.save(); } catch (OException e) { OConsole.oprint("SampleScript Failed:\n" + e.getMessage() + "\n"); } // Clean Up Memory if ( ins != null ) ins.destroy(); } }

### `removeChild`

```java
public int removeChild(int childInsNum) throws OException
```

Removes the Input Child Ins from the Corporate Actions Instrument Group on this Ins. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- childInsNum - The Child Instrument Number that you would like to Remove.

**Returns:** Success: OLF_RETURN_SUCCEED. Failure: Anything Else

**Throws**
- OException

**AvsFunction:** INS_CORPAG_RemoveChild

**Example:** package com.customer.test1; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleCorpActionsInsGroupScript implements IScript { public void execute(IContainerContext context) throws OException { // These Should be Retrieved from the Corporate Action int insNum; int childInsNum; double childMultiplier; int corporateActionId; InsData ins = null; try { ins = Instrument.retrieve(insNum); CorpActionsInsGroup cag = ins.getCorpActionsInsGroup(); // NOTE: Normally you would not destroy the list, but instead empty it. // i.e. - // if ( cag == null ) // cag = ins.newCorpActionsInsGroup(); // cag.empty(); if ( cag != null ) cag.destroy(); // This will be destroyed with 'ins' cag = ins.newCorpActionsInsGroup(); cag.empty(); // This will validate and add the child to the Group // NOTE: validateUniqueness() and validateInsType() are actually called during addChild() and are shown here for completeness. cag.validateUniqueness(childInsNum); cag.validateInsType(childInsNum); cag.addChild(childInsNum, childMultiplier, corporateActionId); // This will be destroyed with 'cag' InsData childIns = cag.getChildIns(childInsNum); childIns.prepareForPricing(); // More Dummy Data to show removal of child from the Group // NOTE: childInsNum should be Updated from the Corporate Action cag.removeChild(childInsNum); // Save the Changes to the Database cag.save(); } catch (OException e) { OConsole.oprint("SampleScript Failed:\n" + e.getMessage() + "\n"); } // Clean Up Memory if ( ins != null ) ins.destroy(); } }

### `getChildIns`

```java
public Instrument getChildIns(int childInsNum) throws OException
```

Retrieves the Input Child Ins from the Corporate Actions Instrument Group on this Ins. NOTE: Do NOT destroy the returned Child Instrument. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- childInsNum - The Child Instrument Number that you would like to Retrieve.

**Returns:** Success: The Linked Child Instrument. Failure: NULL

**Throws**
- OException

**AvsFunction:** INS_CORPAG_GetChildInsData

**Example:** package com.customer.test1; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleCorpActionsInsGroupScript implements IScript { public void execute(IContainerContext context) throws OException { // These Should be Retrieved from the Corporate Action int insNum; int childInsNum; double childMultiplier; int corporateActionId; InsData ins = null; try { ins = Instrument.retrieve(insNum); CorpActionsInsGroup cag = ins.getCorpActionsInsGroup(); // NOTE: Normally you would not destroy the list, but instead empty it. // i.e. - // if ( cag == null ) // cag = ins.newCorpActionsInsGroup(); // cag.empty(); if ( cag != null ) cag.destroy(); // This will be destroyed with 'ins' cag = ins.newCorpActionsInsGroup(); cag.empty(); // This will validate and add the child to the Group // NOTE: validateUniqueness() and validateInsType() are actually called during addChild() and are shown here for completeness. cag.validateUniqueness(childInsNum); cag.validateInsType(childInsNum); cag.addChild(childInsNum, childMultiplier, corporateActionId); // This will be destroyed with 'cag' InsData childIns = cag.getChildIns(childInsNum); childIns.prepareForPricing(); // More Dummy Data to show removal of child from the Group // NOTE: childInsNum should be Updated from the Corporate Action cag.removeChild(childInsNum); // Save the Changes to the Database cag.save(); } catch (OException e) { OConsole.oprint("SampleScript Failed:\n" + e.getMessage() + "\n"); } // Clean Up Memory if ( ins != null ) ins.destroy(); } }

### `save`

```java
public int save() throws OException
```

Saves the changes to the Corporate Actions Instrument Group on this Ins to the Database. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** Success: OLF_RETURN_SUCCEED. Failure: Anything Else

**Throws**
- OException

**AvsFunction:** INS_CORPAG_Save

**Example:** package com.customer.test1; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleCorpActionsInsGroupScript implements IScript { public void execute(IContainerContext context) throws OException { // These Should be Retrieved from the Corporate Action int insNum; int childInsNum; double childMultiplier; int corporateActionId; InsData ins = null; try { ins = Instrument.retrieve(insNum); CorpActionsInsGroup cag = ins.getCorpActionsInsGroup(); // NOTE: Normally you would not destroy the list, but instead empty it. // i.e. - // if ( cag == null ) // cag = ins.newCorpActionsInsGroup(); // cag.empty(); if ( cag != null ) cag.destroy(); // This will be destroyed with 'ins' cag = ins.newCorpActionsInsGroup(); cag.empty(); // This will validate and add the child to the Group // NOTE: validateUniqueness() and validateInsType() are actually called during addChild() and are shown here for completeness. cag.validateUniqueness(childInsNum); cag.validateInsType(childInsNum); cag.addChild(childInsNum, childMultiplier, corporateActionId); // This will be destroyed with 'cag' InsData childIns = cag.getChildIns(childInsNum); childIns.prepareForPricing(); // More Dummy Data to show removal of child from the Group // NOTE: childInsNum should be Updated from the Corporate Action cag.removeChild(childInsNum); // Save the Changes to the Database cag.save(); } catch (OException e) { OConsole.oprint("SampleScript Failed:\n" + e.getMessage() + "\n"); } // Clean Up Memory if ( ins != null ) ins.destroy(); } }

## Source examples

```java
package com.customer.test1; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleCorpActionsInsGroupScript implements IScript { public void execute(IContainerContext context) throws OException { // These Should be Retrieved from the Corporate Action int insNum; int childInsNum; double childMultiplier; int corporateActionId; InsData ins = null; try { ins = Instrument.retrieve(insNum); CorpActionsInsGroup cag = ins.getCorpActionsInsGroup(); // NOTE: This is not needed here, as it will be the same InsData, but // shown here as an example. ins = cag.getInsData(); // NOTE: Normally you would not destroy the list, but instead empty it. // i.e. - // if ( cag == null ) // cag = ins.newCorpActionsInsGroup(); // cag.empty(); if ( cag != null ) cag.destroy(); // This will be destroyed with 'ins' cag = ins.newCorpActionsInsGroup(); cag.empty(); // This will validate and add the child to the Group // NOTE: validateUniqueness() and validateInsType() are actually called during addChild() and are shown here for completeness. cag.validateUniqueness(childInsNum); cag.validateInsType(childInsNum); cag.addChild(childInsNum, childMultiplier, corporateActionId); // This will be destroyed with 'cag' InsData childIns = cag.getChildIns(childInsNum); childIns.prepareForPricing(); // More Dummy Data to show removal of child from the Group // NOTE: childInsNum should be Updated from the Corporate Action cag.removeChild(childInsNum); // Save the Changes to the Database cag.save(); } catch (OException e) { OConsole.oprint("SampleScript Failed:\n" + e.getMessage() + "\n"); } // Clean Up Memory if ( ins != null ) ins.destroy(); } }
```

```java
package com.customer.test1; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleCorpActionsInsGroupScript implements IScript { public void execute(IContainerContext context) throws OException { // These Should be Retrieved from the Corporate Action int insNum; int childInsNum; double childMultiplier; int corporateActionId; InsData ins = null; try { ins = Instrument.retrieve(insNum); CorpActionsInsGroup cag = ins.getCorpActionsInsGroup(); // NOTE: Normally you would not destroy the list, but instead empty it. // i.e. - // if ( cag == null ) // cag = ins.newCorpActionsInsGroup(); // cag.empty(); if ( cag != null ) cag.destroy(); // This will be destroyed with 'ins' cag = ins.newCorpActionsInsGroup(); cag.empty(); // This will validate and add the child to the Group // NOTE: validateUniqueness() and validateInsType() are actually called during addChild() and are shown here for completeness. cag.validateUniqueness(childInsNum); cag.validateInsType(childInsNum); cag.addChild(childInsNum, childMultiplier, corporateActionId); // This will be destroyed with 'cag' InsData childIns = cag.getChildIns(childInsNum); childIns.prepareForPricing(); // More Dummy Data to show removal of child from the Group // NOTE: childInsNum should be Updated from the Corporate Action cag.removeChild(childInsNum); // Save the Changes to the Database cag.save(); } catch (OException e) { OConsole.oprint("SampleScript Failed:\n" + e.getMessage() + "\n"); } // Clean Up Memory if ( ins != null ) ins.destroy(); } }
```

## Provenance

Embedded pages: `CorpActionsInsGroup.html`, `CorpActionsInsGroup_1.html`
