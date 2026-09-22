# GenericActionEvent

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class GenericActionEvent extends java.lang.Object`

Provides an interface with GenericAction which involves GENERIC_ACTION_EVENT enumeration items, rather than ClassId / Freeform Method Name combinations.

## Constructors

### `GenericActionEvent`

```java
public GenericActionEvent()
```

No description documented.

## Methods

### `isValid`

```java
public static int isValid( GENERIC_ACTION_EVENT generic_action_event) throws OException
```

Will determine if a given GENERIC_ACTION_EVENT enumeration entry is valid (can be used) MINIMUM_SYSTEM_VERSION: V91R2SHELL

**Parameters**
- generic_action_event - An enumeration entry from GENERIC_ACTION_EVENT

**Throws**
- OException - OException

**AvsFunction:** GenericActionEvent_IsValid

**Example:** package samples; import com.olf.openjvs.GenericAction; import com.olf.openjvs.GenericActionEvent; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.UserDataWorksheet; import com.olf.openjvs.Util; import com.olf.openjvs.enums.GENERIC_ACTION_CLASS; import com.olf.openjvs.enums.GENERIC_ACTION_EVENT; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { foo(); bar(); } private static void foo() throws OException { GENERIC_ACTION_EVENT e = GENERIC_ACTION_EVENT.GENERIC_ACTION_EVENT_CMOTION_CREATION_REFRESH_POOL_DATA; if (0 == GenericActionEvent.isValid(e)) return; Table actionArgt = GenericAction.createActionArgt(); GENERIC_ACTION_CLASS classId = GenericActionEvent.getClassId(e); String methodName = GenericActionEvent.getMethodName(e); Table methodPayload = GenericActionEvent.buildMethodPayload(e); // populate method payload here GenericAction.actionArgtAddMethod(actionArgt, classId, methodName, methodPayload); UserDataWorksheet.runGenericAction(UserDataWorksheet.getData(), actionArgt); } private static void bar() throws OException { int methodNum = 0; Table actionArgt = UserDataWorksheet.getAuxiliaryData(); while (Util.NOT_FOUND != (methodNum = GenericAction .actionArgtGetNextMethodByClassID( actionArgt, methodNum + 1, GENERIC_ACTION_CLASS.GenericActionClass_CMOTION_CREATION))) { GENERIC_ACTION_CLASS classId = GENERIC_ACTION_CLASS .fromInt(GenericAction.actionArgtGetMethodClassID( actionArgt, methodNum)); String methodName = GenericAction.actionArgtGetMethodName( actionArgt, methodNum); Table methodPayload = GenericAction.actionArgtGetMethodPayload( actionArgt, methodNum); GENERIC_ACTION_EVENT e = GenericActionEvent .classMethodToIdentifier(classId, methodName); if (0 == GenericActionEvent.isValid(e)) continue; switch (e) { case GENERIC_ACTION_EVENT_CMOTION_CREATION_REFRESH_POOL_DATA: // do something with methodPayload methodPayload.viewTable(); break; } } } }

### `getClassId`

```java
public static GENERIC_ACTION_CLASS getClassId( GENERIC_ACTION_EVENT generic_action_event) throws OException
```

This method will get the associated class id for the given GENERIC_ACTION_EVENT enumeration MINIMUM_SYSTEM_VERSION: V91R2SHELL

**Parameters**
- generic_action_event - An enumeration entry from GENERIC_ACTION_EVENT

**Throws**
- OException - OException

**AvsFunction:** GenericActionEvent_GetClassId

**Example:** package samples; import com.olf.openjvs.GenericAction; import com.olf.openjvs.GenericActionEvent; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.UserDataWorksheet; import com.olf.openjvs.Util; import com.olf.openjvs.enums.GENERIC_ACTION_CLASS; import com.olf.openjvs.enums.GENERIC_ACTION_EVENT; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { foo(); bar(); } private static void foo() throws OException { GENERIC_ACTION_EVENT e = GENERIC_ACTION_EVENT.GENERIC_ACTION_EVENT_CMOTION_CREATION_REFRESH_POOL_DATA; if (0 == GenericActionEvent.isValid(e)) return; Table actionArgt = GenericAction.createActionArgt(); GENERIC_ACTION_CLASS classId = GenericActionEvent.getClassId(e); String methodName = GenericActionEvent.getMethodName(e); Table methodPayload = GenericActionEvent.buildMethodPayload(e); // populate method payload here GenericAction.actionArgtAddMethod(actionArgt, classId, methodName, methodPayload); UserDataWorksheet.runGenericAction(UserDataWorksheet.getData(), actionArgt); } private static void bar() throws OException { int methodNum = 0; Table actionArgt = UserDataWorksheet.getAuxiliaryData(); while (Util.NOT_FOUND != (methodNum = GenericAction .actionArgtGetNextMethodByClassID( actionArgt, methodNum + 1, GENERIC_ACTION_CLASS.GenericActionClass_CMOTION_CREATION))) { GENERIC_ACTION_CLASS classId = GENERIC_ACTION_CLASS .fromInt(GenericAction.actionArgtGetMethodClassID( actionArgt, methodNum)); String methodName = GenericAction.actionArgtGetMethodName( actionArgt, methodNum); Table methodPayload = GenericAction.actionArgtGetMethodPayload( actionArgt, methodNum); GENERIC_ACTION_EVENT e = GenericActionEvent .classMethodToIdentifier(classId, methodName); if (0 == GenericActionEvent.isValid(e)) continue; switch (e) { case GENERIC_ACTION_EVENT_CMOTION_CREATION_REFRESH_POOL_DATA: // do something with methodPayload methodPayload.viewTable(); break; } } } }

### `getMethodName`

```java
public static java.lang.String getMethodName( GENERIC_ACTION_EVENT generic_action_event) throws OException
```

This method will get the associated method name for the GENERIC_ACTION_EVENT enumeration MINIMUM_SYSTEM_VERSION: V91R2SHELL

**Parameters**
- generic_action_event - An enumeration entry from GENERIC_ACTION_EVENT

**Throws**
- OException - OException

**AvsFunction:** GenericActionEvent_GetMethodName

**Example:** package samples; import com.olf.openjvs.GenericAction; import com.olf.openjvs.GenericActionEvent; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.UserDataWorksheet; import com.olf.openjvs.Util; import com.olf.openjvs.enums.GENERIC_ACTION_CLASS; import com.olf.openjvs.enums.GENERIC_ACTION_EVENT; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { foo(); bar(); } private static void foo() throws OException { GENERIC_ACTION_EVENT e = GENERIC_ACTION_EVENT.GENERIC_ACTION_EVENT_CMOTION_CREATION_REFRESH_POOL_DATA; if (0 == GenericActionEvent.isValid(e)) return; Table actionArgt = GenericAction.createActionArgt(); GENERIC_ACTION_CLASS classId = GenericActionEvent.getClassId(e); String methodName = GenericActionEvent.getMethodName(e); Table methodPayload = GenericActionEvent.buildMethodPayload(e); // populate method payload here GenericAction.actionArgtAddMethod(actionArgt, classId, methodName, methodPayload); UserDataWorksheet.runGenericAction(UserDataWorksheet.getData(), actionArgt); } private static void bar() throws OException { int methodNum = 0; Table actionArgt = UserDataWorksheet.getAuxiliaryData(); while (Util.NOT_FOUND != (methodNum = GenericAction .actionArgtGetNextMethodByClassID( actionArgt, methodNum + 1, GENERIC_ACTION_CLASS.GenericActionClass_CMOTION_CREATION))) { GENERIC_ACTION_CLASS classId = GENERIC_ACTION_CLASS .fromInt(GenericAction.actionArgtGetMethodClassID( actionArgt, methodNum)); String methodName = GenericAction.actionArgtGetMethodName( actionArgt, methodNum); Table methodPayload = GenericAction.actionArgtGetMethodPayload( actionArgt, methodNum); GENERIC_ACTION_EVENT e = GenericActionEvent .classMethodToIdentifier(classId, methodName); if (0 == GenericActionEvent.isValid(e)) continue; switch (e) { case GENERIC_ACTION_EVENT_CMOTION_CREATION_REFRESH_POOL_DATA: // do something with methodPayload methodPayload.viewTable(); break; } } } }

### `buildMethodPayload`

```java
public static Table buildMethodPayload( GENERIC_ACTION_EVENT generic_action_event) throws OException
```

This method will build the method payload structure for the given enumeration entry MINIMUM_SYSTEM_VERSION: V91R1

**Parameters**
- generic_action_event - An enumeration entry from GENERIC_ACTION_EVENT

**Throws**
- OException - OException

**AvsFunction:** GenericActionEvent_BuildMethodPayload

**Example:** package samples; import com.olf.openjvs.GenericAction; import com.olf.openjvs.GenericActionEvent; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.UserDataWorksheet; import com.olf.openjvs.Util; import com.olf.openjvs.enums.GENERIC_ACTION_CLASS; import com.olf.openjvs.enums.GENERIC_ACTION_EVENT; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { foo(); bar(); } private static void foo() throws OException { GENERIC_ACTION_EVENT e = GENERIC_ACTION_EVENT.GENERIC_ACTION_EVENT_CMOTION_CREATION_REFRESH_POOL_DATA; if (0 == GenericActionEvent.isValid(e)) return; Table actionArgt = GenericAction.createActionArgt(); GENERIC_ACTION_CLASS classId = GenericActionEvent.getClassId(e); String methodName = GenericActionEvent.getMethodName(e); Table methodPayload = GenericActionEvent.buildMethodPayload(e); // populate method payload here GenericAction.actionArgtAddMethod(actionArgt, classId, methodName, methodPayload); UserDataWorksheet.runGenericAction(UserDataWorksheet.getData(), actionArgt); } private static void bar() throws OException { int methodNum = 0; Table actionArgt = UserDataWorksheet.getAuxiliaryData(); while (Util.NOT_FOUND != (methodNum = GenericAction .actionArgtGetNextMethodByClassID( actionArgt, methodNum + 1, GENERIC_ACTION_CLASS.GenericActionClass_CMOTION_CREATION))) { GENERIC_ACTION_CLASS classId = GENERIC_ACTION_CLASS .fromInt(GenericAction.actionArgtGetMethodClassID( actionArgt, methodNum)); String methodName = GenericAction.actionArgtGetMethodName( actionArgt, methodNum); Table methodPayload = GenericAction.actionArgtGetMethodPayload( actionArgt, methodNum); GENERIC_ACTION_EVENT e = GenericActionEvent .classMethodToIdentifier(classId, methodName); if (0 == GenericActionEvent.isValid(e)) continue; switch (e) { case GENERIC_ACTION_EVENT_CMOTION_CREATION_REFRESH_POOL_DATA: // do something with methodPayload methodPayload.viewTable(); break; } } } }

### `classMethodToIdentifier`

```java
public static GENERIC_ACTION_EVENT classMethodToIdentifier( GENERIC_ACTION_CLASS generic_action_class, java.lang.String method) throws OException
```

Given a class id and method name, returns the associated GENERIC_ACTION_EVENT enumeration entry. MINIMUM_SYSTEM_VERSION: V91R2SHELL

**Parameters**
- generic_action_class - An enumeration entry from GENERIC_ACTION_CLASS
- method - A freeform Method Name

**Throws**
- OException - OException

**AvsFunction:** GenericActionEvent_ClassMethodToIdentifier

**Example:** package samples; import com.olf.openjvs.GenericAction; import com.olf.openjvs.GenericActionEvent; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.UserDataWorksheet; import com.olf.openjvs.Util; import com.olf.openjvs.enums.GENERIC_ACTION_CLASS; import com.olf.openjvs.enums.GENERIC_ACTION_EVENT; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { foo(); bar(); } private static void foo() throws OException { GENERIC_ACTION_EVENT e = GENERIC_ACTION_EVENT.GENERIC_ACTION_EVENT_CMOTION_CREATION_REFRESH_POOL_DATA; if (0 == GenericActionEvent.isValid(e)) return; Table actionArgt = GenericAction.createActionArgt(); GENERIC_ACTION_CLASS classId = GenericActionEvent.getClassId(e); String methodName = GenericActionEvent.getMethodName(e); Table methodPayload = GenericActionEvent.buildMethodPayload(e); // populate method payload here GenericAction.actionArgtAddMethod(actionArgt, classId, methodName, methodPayload); UserDataWorksheet.runGenericAction(UserDataWorksheet.getData(), actionArgt); } private static void bar() throws OException { int methodNum = 0; Table actionArgt = UserDataWorksheet.getAuxiliaryData(); while (Util.NOT_FOUND != (methodNum = GenericAction .actionArgtGetNextMethodByClassID( actionArgt, methodNum + 1, GENERIC_ACTION_CLASS.GenericActionClass_CMOTION_CREATION))) { GENERIC_ACTION_CLASS classId = GENERIC_ACTION_CLASS .fromInt(GenericAction.actionArgtGetMethodClassID( actionArgt, methodNum)); String methodName = GenericAction.actionArgtGetMethodName( actionArgt, methodNum); Table methodPayload = GenericAction.actionArgtGetMethodPayload( actionArgt, methodNum); GENERIC_ACTION_EVENT e = GenericActionEvent .classMethodToIdentifier(classId, methodName); if (0 == GenericActionEvent.isValid(e)) continue; switch (e) { case GENERIC_ACTION_EVENT_CMOTION_CREATION_REFRESH_POOL_DATA: // do something with methodPayload methodPayload.viewTable(); break; } } } }

## Source examples

```java
package samples; import com.olf.openjvs.GenericAction; import com.olf.openjvs.GenericActionEvent; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.UserDataWorksheet; import com.olf.openjvs.Util; import com.olf.openjvs.enums.GENERIC_ACTION_CLASS; import com.olf.openjvs.enums.GENERIC_ACTION_EVENT; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { foo(); bar(); } private static void foo() throws OException { GENERIC_ACTION_EVENT e = GENERIC_ACTION_EVENT.GENERIC_ACTION_EVENT_CMOTION_CREATION_REFRESH_POOL_DATA; if (0 == GenericActionEvent.isValid(e)) return; Table actionArgt = GenericAction.createActionArgt(); GENERIC_ACTION_CLASS classId = GenericActionEvent.getClassId(e); String methodName = GenericActionEvent.getMethodName(e); Table methodPayload = GenericActionEvent.buildMethodPayload(e); // populate method payload here GenericAction.actionArgtAddMethod(actionArgt, classId, methodName, methodPayload); UserDataWorksheet.runGenericAction(UserDataWorksheet.getData(), actionArgt); } private static void bar() throws OException { int methodNum = 0; Table actionArgt = UserDataWorksheet.getAuxiliaryData(); while (Util.NOT_FOUND != (methodNum = GenericAction .actionArgtGetNextMethodByClassID( actionArgt, methodNum + 1, GENERIC_ACTION_CLASS.GenericActionClass_CMOTION_CREATION))) { GENERIC_ACTION_CLASS classId = GENERIC_ACTION_CLASS .fromInt(GenericAction.actionArgtGetMethodClassID( actionArgt, methodNum)); String methodName = GenericAction.actionArgtGetMethodName( actionArgt, methodNum); Table methodPayload = GenericAction.actionArgtGetMethodPayload( actionArgt, methodNum); GENERIC_ACTION_EVENT e = GenericActionEvent .classMethodToIdentifier(classId, methodName); if (0 == GenericActionEvent.isValid(e)) continue; switch (e) { case GENERIC_ACTION_EVENT_CMOTION_CREATION_REFRESH_POOL_DATA: // do something with methodPayload methodPayload.viewTable(); break; } } } }
```

## Provenance

Embedded pages: `GenericActionEvent.html`, `GenericActionEvent_1.html`
