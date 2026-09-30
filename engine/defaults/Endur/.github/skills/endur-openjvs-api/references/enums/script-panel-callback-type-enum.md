# SCRIPT_PANEL_CALLBACK_TYPE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum SCRIPT_PANEL_CALLBACK_TYPE_ENUM extends java.lang.Enum< SCRIPT_PANEL_CALLBACK_TYPE_ENUM >`

No class-level description documented.

## Constants

- `SCRIPT_PANEL_CALENDAR`
- `SCRIPT_PANEL_CLICK`
- `SCRIPT_PANEL_COMBOBOX`
- `SCRIPT_PANEL_DBLCLICK`
- `SCRIPT_PANEL_EDIT`
- `SCRIPT_PANEL_FKEY`
- `SCRIPT_PANEL_INIT`
- `SCRIPT_PANEL_MENU`
- `SCRIPT_PANEL_PUSHBUTTON`
- `SCRIPT_PANEL_RV_MESSAGE`
- `SCRIPT_PANEL_TED`
- `SCRIPT_PANEL_TIMER`
- `SCRIPT_PANEL_TREEVIEW_POSTPROCESS`

## Constructors

None documented.

## Methods

### `values`

```java
public static SCRIPT_PANEL_CALLBACK_TYPE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (SCRIPT_PANEL_CALLBACK_TYPE_ENUM c : SCRIPT_PANEL_CALLBACK_TYPE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static SCRIPT_PANEL_CALLBACK_TYPE_ENUM valueOf(java.lang.String name)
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
public static SCRIPT_PANEL_CALLBACK_TYPE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (SCRIPT_PANEL_CALLBACK_TYPE_ENUM c : SCRIPT_PANEL_CALLBACK_TYPE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `SCRIPT_PANEL_CALLBACK_TYPE_ENUM.html`, `SCRIPT_PANEL_CALLBACK_TYPE_ENUM_1.html`
