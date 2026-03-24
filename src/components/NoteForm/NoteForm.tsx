import * as Yup from 'yup';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import css from './NoteForm.module.css';

const validationSchema = Yup.object({
    title: Yup.string().min(3).max(50).required('Required'),
    content: Yup.string().max(500),
    tag: Yup.string()
        .oneOf(['Todo', 'Work', 'Personal', 'Meeting', 'Shopping'])
        .required('Required'),
});

export default function NoteForm() {
    return (
        <Formik
            initialValues={{
                title: '',
                content: '',
                tag: 'Todo',
            }}
            validationSchema={validationSchema}
            onSubmit={(values) => {
                console.log(values);
            }}
        >
            <Form>
                <Field name="title" />
                <ErrorMessage name="title" />

                <Field name="content" />
                <ErrorMessage name="content" />

                <Field as="select" name="tag">
                    <option value="Todo">Todo</option>
                    <option value="Work">Work</option>
                </Field>

                <button type="submit">Create</button>
            </Form>
        </Formik>
    );
    <form className={css.form}>
        <div className={css.formGroup}>
            <label>Title</label>
            <input className={css.input} />
        </div>

        <div className={css.actions}>
            <button className={css.cancelButton}>Cancel</button>
            <button className={css.submitButton}>Create</button>
        </div>
    </form>
}