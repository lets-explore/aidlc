# ENUM_UDW_EVENT

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ENUM_UDW_EVENT extends java.lang.Enum< ENUM_UDW_EVENT >`

No class-level description documented.

## Constants

- `UDW_ADD_ROW_EVENT`
- `UDW_CALENDAR_EVENT`
- `UDW_CLICK_EVENT`
- `UDW_COMBO_BOX_EVENT`
- `UDW_CUSTOM_BUTTON_EVENT`
- `UDW_CUSTOM_MENU_EVENT`
- `UDW_DBLCLICK_EVENT`
- `UDW_DISPLAY_PICKLIST_EVENT`
- `UDW_EVENT_NONE`
- `UDW_FKEY_EVENT`
- `UDW_GENERIC_EVENT`
- `UDW_JOB_FAIL_EVENT`
- `UDW_NUM_EVENTS`
- `UDW_POST_JOB_IN_PROCESS_EVENT`
- `UDW_POST_PROCESS_EVENT`
- `UDW_PRE_PROCESS_EVENT`
- `UDW_RV_MESSAGE_EVENT`
- `UDW_TED_EVENT`
- `UDW_TIMER_EVENT`
- `UDW_TREEVIEW_POSTPROCESS_EVENT`
- `UDW_VALUE_CHANGED_EVENT`

## Constructors

None documented.

## Methods

### `values`

```java
public static ENUM_UDW_EVENT [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ENUM_UDW_EVENT c : ENUM_UDW_EVENT.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ENUM_UDW_EVENT valueOf(java.lang.String name)
```

Returns the enum constant of this type with the specified name. The string must match exactly an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters**
- name - the name of the enum constant to be returned.

**Returns:** the enum constant with the specified name

**Throws**
- java.lang.IllegalArgumentException - if this enum type has no constant with the specified name
- java.lang.NullPointerException - if the argument is null

### `toInt`

```java
public final int toInt()
```

No description documented.

### `jvsValue`

```java
@Deprecated public final int jvsValue()
```

Deprecated.

### `fromInt`

```java
public static ENUM_UDW_EVENT fromInt(int id)
```

No description documented.

## Source examples

```java
for (ENUM_UDW_EVENT c : ENUM_UDW_EVENT.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ENUM_UDW_EVENT.html`, `ENUM_UDW_EVENT_1.html`
