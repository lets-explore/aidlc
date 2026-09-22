# OLFToolkitAttach

**Package:** `com.olf.openjvs.toolkit`  
**Kind:** class  
**Declaration:** `public class OLFToolkitAttach extends java.lang.Object`

The Class Toolkit is used to attach to a Master session or to run a stand-alone instance of application.

## Constructors

### `OLFToolkitAttach`

```java
public OLFToolkitAttach()
```

No description documented.

## Methods

### `attachApp`

```java
public void attachApp() throws OException
```

Attach to a default Master instance using a default name assigned to this toolkit process.

**Throws**
- OException

### `attachApp`

```java
public void attachApp(java.lang.String programName) throws OException
```

Attach to a default Master session with provided program name.

**Parameters**
- programName - name of program to be attached to the master

**Throws**
- OException

### `attachApp`

```java
public void attachApp(java.lang.String programName, boolean controlFlag) throws OException
```

Attach to a default Master instance providing program name and controlFlag.

**Parameters**
- programName - name of this toolkit program to be attached to a default Master
- controlFlag - If set to false, do not bring down this toolkit application when Master goes down and fire the MasterDownListener observer. If set to true then bring down this toolkit application when Master goes down.

**Throws**
- OException

### `attachApp`

```java
public void attachApp(java.lang.String programName, boolean controlFlag, java.lang.String sessionFilename) throws OException
```

Attach to a Master session using a specific session file.

**Parameters**
- programName - name of this toolkit program to be attached to a Master
- controlFlag - If set to false, do not bring down this toolkit application when Master goes down and fire the MasterDownListener observer. If set to true then bring down this toolkit application when Master goes down.
- sessionFilename - the session file name

**Throws**
- OException

### `attachApp`

```java
public void attachApp(java.lang.String programName, java.lang.String masterName) throws OException
```

Attach to a named Master session with provided program name.

**Parameters**
- programName - name of program to be attached to the master
- masterName - name of the master to attach to

**Throws**
- OException

### `attachApp`

```java
public void attachApp(java.lang.String programName, java.lang.String masterName, boolean controlFlag) throws OException
```

Attach to a named Master session with provided program name and control flag.

**Parameters**
- programName - name of program to be attached to the master
- masterName - name of the master to attach to
- controlFlag - If set to 0, do not bring down this toolkit application when Master goes down and fire the MasterDownListener observer. If set to 1 then bring down this toolkit application when Master goes down.

**Throws**
- OException

### `detachApp`

```java
public void detachApp() throws OException
```

Detach from a Master session.

**Throws**
- OException

### `TK_InitApp`

```java
public void TK_InitApp() throws OException
```

Start a stand-alone toolkit in current directory, using the configuration file in AB_OLF_CONFIG_FILE

**Throws**
- OException

### `TK_InitApp`

```java
public void TK_InitApp(java.lang.String cfg_file) throws OException
```

Start a stand-alone toolkit in current directory, using the specified configuration file.

**Parameters**
- cfg_file - the Endur/Findur configuration file to use

**Throws**
- OException

### `TK_InitApp`

```java
public void TK_InitApp(java.lang.String user, java.lang.String password, java.lang.String database, java.lang.String server) throws OException
```

Start a stand-alone toolkit in current directory.

**Parameters**
- user - the database user name
- password - the database password for the user
- database - the database instance name
- server - the database server host name

**Throws**
- OException

### `TK_InitApp`

```java
public void TK_InitApp(java.lang.String user, java.lang.String password, java.lang.String database, java.lang.String server, java.lang.String change_dir) throws OException
```

Start a standalone toolkit.

**Parameters**
- user - the database user name
- password - the database password for the user
- database - the database instance name
- server - the database server hostname
- change_dir - the Endur/Findur directory containing the executables and dynamic libraries

**Throws**
- OException

### `TK_InitApp`

```java
public void TK_InitApp(java.lang.String user, java.lang.String password, java.lang.String database, java.lang.String server, java.lang.String change_dir, java.lang.String config_file) throws OException
```

Start a standalone toolkit.

**Parameters**
- user - the database user name
- password - the database password for the user
- database - the database instance name
- server - the database server hostname
- change_dir - the Endur/Findur directory containing the executables and dynamic libraries
- config_file - the Endur/Findur configuration file to use

**Throws**
- OException

### `TK_ExitApp`

```java
public void TK_ExitApp() throws OException
```

Exit from toolkit running in stand-alone mode. Once exited the toolkit cannot be initialized/started again.

**Throws**
- OException

### `getServerMode`

```java
public boolean getServerMode()
```

Checks if this toolkit application is in server mode (non-interactive).

**Returns:** true, if is in server mode

### `isAttached`

```java
public boolean isAttached()
```

Checks if this toolkit is attached to a master.

**Returns:** true, if the toolkit is attached

### `setServerMode`

```java
public void setServerMode(boolean serverModeOn)
```

Sets the server mode.

**Parameters**
- serverModeOn - the server mode, true - server/non-interactive mode, false - all the alert windows are enabled.

### `addMasterDownListener`

```java
public int addMasterDownListener( IMasterDownListener masterDownListener)
```

Sets the master down listener. The listener will be notified when its Master goes down. This will only occur if the controlFlag parameter in the attach method is set to 0.

**Parameters**
- masterDownListener - the class implementing the IMasterDownListener interface

**Returns:** index id representing the listener. This id can be used to remove listener using the removeMasterDownListener method.

### `removeMasterDownListener`

```java
public boolean removeMasterDownListener( IMasterDownListener masterDownListener)
```

Remove the master down listener by instance.

**Parameters**
- masterDownListener - the class implementing the IMasterDownListener interface that should be removed for the list of listeners.

**Returns:** true if the listener was found and removed

### `removeMasterDownListener`

```java
public IMasterDownListener removeMasterDownListener(int index)
```

Remove the master down listener by index.

**Parameters**
- index - index of a listener obtained previously by addMasterDownListener call

**Returns:** Listener just removed from the list of listeners or null

### `executeSync`

```java
public void executeSync( IExecutable executable) throws OException
```

Execute block of code calling OLF functionality synchronously, i.e. atomically not yielding control to other threads that are using OLF functionality.

**Parameters**
- executable - interface/callback with single method execute

**Throws**
- OException - passed from execute method

### `getTrollFeatureData`

```java
public java.lang.String getTrollFeatureData()
```

No description documented.

**Returns:** previously set feature data

### `getTrollFeatureKey`

```java
public int getTrollFeatureKey()
```

No description documented.

**Returns:** previously set magic number

### `getTrollFeatureName`

```java
public java.lang.String getTrollFeatureName()
```

No description documented.

**Returns:** previously set feature name

### `setTrollFeatureData`

```java
public void setTrollFeatureData(java.lang.String trollFeatureData)
```

Set feature data to be used during Attach/Init

**Parameters**
- trollFeatureData - additional feature data

### `setTrollFeatureKey`

```java
public void setTrollFeatureKey(int trollFeatureKey)
```

Set magic number to be used during Attach/Init

**Parameters**
- trollFeatureKey - magic number

### `setTrollFeatureName`

```java
public void setTrollFeatureName(java.lang.String trollFeatureName)
```

Set feature name to be used during Attach/Init

**Parameters**
- trollFeatureName - feature name

### `addAlertMessageObserver`

```java
public void addAlertMessageObserver( IAlertMessageObserver sink) throws DuplicateSinkException
```

No description documented.

**Throws**
- DuplicateSinkException

### `removeAlertMessageObserver`

```java
public void removeAlertMessageObserver( IAlertMessageObserver sink) throws SinkNotFoundException
```

No description documented.

**Throws**
- SinkNotFoundException

### `setTableExceptionsAttributeStatus`

```java
public void setTableExceptionsAttributeStatus(boolean attributeValue) throws AlreadyConnectedException
```

This function can be used to set the Table class exception attribute status. This attribute controls whether functions in this class should throw exceptions on error or not. For backward compatibility the default value is false (which means no exceptions thrown). All new tookit applications should turn this feature on. Existing applications would benefit from turning it on but need to be tested first.

**Throws**
- AlreadyConnectedException

## Source examples

No source example documented.

## Provenance

Embedded pages: `OLFToolkitAttach.html`, `OLFToolkitAttach_1.html`
